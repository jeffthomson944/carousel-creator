const fs = require('fs');
const path = require('path');
const Handlebars = require('handlebars');

const TEMPLATE_DIR = path.join(__dirname, '..', 'templates');

function resolveTemplateDir(template) {
  const templateDir = path.join(TEMPLATE_DIR, template || 'default');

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
  const templateDir = resolveTemplateDir(template);
  const stylePath = path.join(templateDir, 'style.css');
  
  // Load template-specific CSS and inject brand colors
  let css = fs.readFileSync(stylePath, 'utf8');
  
  // Inject brand colors into CSS variables
  css = css.replace(/\{\{brand\.colors\.primary\}\}/g, brand.colors.primary);
  css = css.replace(/\{\{brand\.colors\.secondary\}\}/g, brand.colors.secondary);
  css = css.replace(/\{\{brand\.colors\.accent\}\}/g, brand.colors.accent);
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
    // First slide = cover, last slide = cta, rest = content
    if (index === 0) return coverTemplate(context);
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
${css}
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
