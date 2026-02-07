const puppeteer = require('puppeteer');

async function generatePdf({ html, outputPath }) {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1080, height: 1080 });
    await page.setContent(html, { waitUntil: 'networkidle0' });
    await page.pdf({
      path: outputPath,
      printBackground: true,
      width: '1080px',
      height: '1080px',
      preferCSSPageSize: true
    });
  } finally {
    await browser.close();
  }
}

module.exports = {
  generatePdf
};
