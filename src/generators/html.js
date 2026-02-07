const fs = require('fs');
const path = require('path');
const Handlebars = require('handlebars');

const TEMPLATE_DIR = path.join(__dirname, '..', 'templates');
const STYLE_PATH = path.join(__dirname, '..', 'styles', 'carousel.css');

function resolveTemplateDir(template) {
  const templateDir = template && template !== 'default'
    ? path.join(TEMPLATE_DIR, template)
    : TEMPLATE_DIR;

  if (!fs.existsSync(templateDir)) {
    const err = new Error(`Template not found: ${template || 'default'}`);
    err.details = `Expected templates in ${templateDir}`;
    throw err;
  }

  const requiredTemplates = ['cover', 'content', 'cta'];
  const missing = requiredTemplates.filter((name) => {
    const templatePath = path.join(templateDir, `${name}.hbs`);
    return !fs.existsSync(templatePath);
  });

  if (missing.length) {
    const err = new Error(`Template files missing for ${template || 'default'}.`);
    err.details = `Missing: ${missing.join(', ')} in ${templateDir}`;
    throw err;
  }

  return templateDir;
}

function loadTemplate(name, templateDir) {
  const templatePath = path.join(templateDir, `${name}.hbs`);
  const source = fs.readFileSync(templatePath, 'utf8');
  return Handlebars.compile(source);
}

function buildHtml({ meta, slides, brand, template }) {
  const css = fs.readFileSync(STYLE_PATH, 'utf8');
  const brandStyle = `\n:root {\n  --primary: ${brand.colors.primary};\n  --secondary: ${brand.colors.secondary};\n  --accent: ${brand.colors.accent};\n  --heading-font: '${brand.fonts.heading}', sans-serif;\n  --body-font: '${brand.fonts.body}', sans-serif;\n}\n`;
  const templateDir = resolveTemplateDir(template);
  const coverTemplate = loadTemplate('cover', templateDir);
  const contentTemplate = loadTemplate('content', templateDir);
  const ctaTemplate = loadTemplate('cta', templateDir);

  const renderedSlides = slides.map((slide, index) => {
    const context = {
      meta,
      slide,
      brand,
      totalSlides: slides.length,
      index: index + 1,
      template
    };
    const hasBody = Boolean(slide.markdown && slide.markdown.trim());
    if (!hasBody) return coverTemplate(context);
    if (index === slides.length - 1) return ctaTemplate(context);
    return contentTemplate(context);
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${meta.title || 'Carousel'}</title>
  <style>
${css}\n${brandStyle}
  </style>
</head>
<body>
  <div class="deck">
    ${renderedSlides.join('\n')}
  </div>
</body>
</html>`;
}

module.exports = {
  buildHtml
};
