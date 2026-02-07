const fs = require('fs');
const path = require('path');
const Handlebars = require('handlebars');

const TEMPLATE_DIR = path.join(__dirname, '..', 'templates');
const STYLE_PATH = path.join(__dirname, '..', 'styles', 'carousel.css');

function loadTemplate(name) {
  const templatePath = path.join(TEMPLATE_DIR, `${name}.hbs`);
  const source = fs.readFileSync(templatePath, 'utf8');
  return Handlebars.compile(source);
}

function buildHtml({ meta, slides, brand, template }) {
  const css = fs.readFileSync(STYLE_PATH, 'utf8');
  const brandStyle = `\n:root {\n  --primary: ${brand.colors.primary};\n  --secondary: ${brand.colors.secondary};\n  --accent: ${brand.colors.accent};\n  --heading-font: '${brand.fonts.heading}', sans-serif;\n  --body-font: '${brand.fonts.body}', sans-serif;\n}\n`;
  const coverTemplate = loadTemplate('cover');
  const contentTemplate = loadTemplate('content');
  const ctaTemplate = loadTemplate('cta');

  const renderedSlides = slides.map((slide, index) => {
    const context = {
      meta,
      slide,
      brand,
      totalSlides: slides.length,
      index: index + 1,
      template
    };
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
${brandStyle}\n${css}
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
