const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function formatHtml(source) {
  const tokens = source.replace(/>\s+</g, '><').trim().match(/<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<[^>]+>|[^<]+/gi) || [];
  const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  const inlineTags = new Set(['a', 'abbr', 'b', 'br', 'button', 'code', 'em', 'img', 'input', 'label', 'small', 'span', 'strong', 'sub', 'sup']);
  const lines = [];
  let depth = 0;
  for (const token of tokens) {
    const text = token.trim();
    if (!text) continue;
    const closing = /^<\//.test(text);
    const opening = /^<[^!/][^>]*>$/.test(text);
    const name = (text.match(/^<\/?\s*([\w-]+)/) || [,''])[1].toLowerCase();
    if (closing) depth = Math.max(0, depth - 1);
    if (opening && !closing && !voidTags.has(name)) {
      lines.push('  '.repeat(depth) + text);
      depth++;
    } else {
      lines.push('  '.repeat(depth) + text);
      if (closing && inlineTags.has(name)) depth = Math.max(0, depth);
    }
  }
  return lines.join('\n') + '\n';
}

function formatCss(source) {
  const compact = source.replace(/\s*{\s*/g, '{').replace(/\s*}\s*/g, '}').replace(/\s*;\s*/g, ';').replace(/\s*:\s*/g, ':').trim();
  const out = [];
  let depth = 0;
  let buf = '';
  for (const ch of compact) {
    if (ch === '{') {
      out.push('  '.repeat(depth) + buf.trim() + ' {'); buf = ''; depth++;
    } else if (ch === '}') {
      if (buf.trim()) out.push('  '.repeat(depth) + buf.trim());
      buf = ''; depth = Math.max(0, depth - 1); out.push('  '.repeat(depth) + '}');
    } else if (ch === ';') {
      out.push('  '.repeat(depth) + buf.trim() + ';'); buf = '';
    } else { buf += ch; }
  }
  if (buf.trim()) out.push('  '.repeat(depth) + buf.trim());
  return out.join('\n') + '\n';
}

for (const dir of ['.', 'pages']) {
  for (const file of fs.readdirSync(path.join(root, dir))) {
    const full = path.join(root, dir, file);
    if (file.endsWith('.html')) fs.writeFileSync(full, formatHtml(fs.readFileSync(full, 'utf8')));
  }
}
const css = path.join(root, 'css', 'style.css');
fs.writeFileSync(css, formatCss(fs.readFileSync(css, 'utf8')));
