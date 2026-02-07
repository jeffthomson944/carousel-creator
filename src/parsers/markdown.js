const { marked } = require('marked');
const hljs = require('highlight.js');

// Configure marked with custom renderer for syntax highlighting
const renderer = new marked.Renderer();
renderer.code = function(code, language) {
  if (language && hljs.getLanguage(language)) {
    try {
      const highlighted = hljs.highlight(code, { language }).value;
      return `<pre><code class="hljs language-${language}">${highlighted}</code></pre>`;
    } catch (__) {}
  }
  return `<pre><code>${code}</code></pre>`;
};

marked.setOptions({ renderer });

function parseFrontmatter(lines) {
  const meta = {};
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const sepIndex = trimmed.indexOf(':');
    if (sepIndex === -1) continue;
    const key = trimmed.slice(0, sepIndex).trim();
    let value = trimmed.slice(sepIndex + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    meta[key] = value;
  }
  return meta;
}

function parseMarkdown(input) {
  const normalized = input.replace(/\r\n/g, '\n');
  let body = normalized.trim();
  let meta = {};

  if (body.startsWith('---\n')) {
    const end = body.indexOf('\n---\n', 4);
    if (end !== -1) {
      const frontmatterBlock = body.slice(4, end).trim();
      meta = parseFrontmatter(frontmatterBlock.split('\n'));
      body = body.slice(end + 5).trim();
    }
  }

  const sections = body.length
    ? body.split(/\n---\n/)
    : [];

  const slides = sections
    .map((section, index) => {
      const trimmedSection = section.trim();
      if (!trimmedSection) return null;
      const lines = trimmedSection.split('\n');
      if (!lines.length) return null;
      let title = '';
      let contentLines = lines;
      const headingIndex = lines.findIndex((line) => line.trim().startsWith('#'));
      if (headingIndex !== -1) {
        title = lines[headingIndex].replace(/^#+/, '').trim();
        contentLines = lines.slice(headingIndex + 1);
      }
      const markdown = contentLines.join('\n').trim();
      const html = markdown ? marked.parse(markdown) : '';
      return {
        index: index + 1,
        title,
        markdown,
        html
      };
    })
    .filter(Boolean);

  return { meta, slides };
}

module.exports = {
  parseMarkdown
};
