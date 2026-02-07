const path = require('path');
const fs = require('fs-extra');
const { parseMarkdown } = require('./parsers/markdown');
const { buildHtml } = require('./generators/html');
const { generatePdf } = require('./generators/pdf');

const DEFAULT_BRAND = {
  name: 'Default Brand',
  colors: {
    primary: '#0A66C2',
    secondary: '#FFFFFF',
    accent: '#111111'
  },
  fonts: {
    heading: 'Inter',
    body: 'Inter'
  },
  logo: null,
  authorPhoto: null
};

async function loadBrandConfig(filePath) {
  if (!filePath) return DEFAULT_BRAND;
  const exists = await fs.pathExists(filePath);
  if (!exists) {
    const err = new Error(`Brand config not found: ${filePath}`);
    err.details = 'Check the --brand path or remove the option to use defaults.';
    throw err;
  }
  const data = await fs.readFile(filePath, 'utf8');
  let parsed;
  try {
    parsed = JSON.parse(data);
  } catch (error) {
    const err = new Error('Brand config JSON is invalid.');
    err.details = error.message;
    throw err;
  }
  const baseDir = path.dirname(filePath);
  const resolveAsset = (assetPath) => {
    if (!assetPath) return null;
    return path.isAbsolute(assetPath) ? assetPath : path.resolve(baseDir, assetPath);
  };
  return {
    ...DEFAULT_BRAND,
    ...parsed,
    colors: { ...DEFAULT_BRAND.colors, ...(parsed.colors || {}) },
    fonts: { ...DEFAULT_BRAND.fonts, ...(parsed.fonts || {}) },
    logo: resolveAsset(parsed.logo),
    authorPhoto: resolveAsset(parsed.authorPhoto)
  };
}

async function validateBrandAssets(brandConfig) {
  const validated = { ...brandConfig };
  const assets = [
    { key: 'logo', label: 'Brand logo' },
    { key: 'authorPhoto', label: 'Author photo' }
  ];

  for (const asset of assets) {
    const assetPath = brandConfig[asset.key];
    if (!assetPath) continue;
    const exists = await fs.pathExists(assetPath);
    if (!exists) {
      console.warn(`${asset.label} not found at ${assetPath}. Skipping.`);
      validated[asset.key] = null;
    }
  }

  return validated;
}

async function run({ input, brand, output, format, template }) {
  const inputExists = await fs.pathExists(input);
  if (!inputExists) {
    const err = new Error(`Input markdown not found: ${input}`);
    err.details = 'Check the input path.';
    throw err;
  }

  const markdown = await fs.readFile(input, 'utf8');
  const brandConfig = await validateBrandAssets(await loadBrandConfig(brand));
  const parsed = parseMarkdown(markdown);

  if (!parsed.slides.length) {
    const err = new Error('No slides found in markdown.');
    err.details = 'Add slide sections separated by --- and headings.';
    throw err;
  }

  const html = buildHtml({
    meta: parsed.meta,
    slides: parsed.slides,
    brand: brandConfig,
    template
  });

  await fs.ensureDir(output);

  if (format === 'html') {
    const outputPath = path.join(output, 'carousel.html');
    await fs.writeFile(outputPath, html, 'utf8');
    return { outputPath };
  }

  if (format === 'pdf') {
    const outputPath = path.join(output, 'carousel.pdf');
    await generatePdf({ html, outputPath });
    return { outputPath };
  }

  const err = new Error(`Unsupported format: ${format}`);
  err.details = 'Use --format pdf or --format html.';
  throw err;
}

module.exports = {
  run
};
