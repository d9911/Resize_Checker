// Makes the root index.html: one page that any static server, or no server at all, can open.
// Runs after `vite build --mode single`, see `npm run build:page`. Edit src/index.html, not the result.
import fs from 'node:fs';

const build = new URL('../build/', import.meta.url);
const read = name => fs.readFileSync(new URL(name, build), 'utf8');
const html = read('index.html');
const css = read('index.css');
const js = read('index.js');
const script = /<script\b[^>]*\bsrc="\/?index\.js"[^>]*><\/script>/;
const stylesheet = /<link\b[^>]*\bhref="\/?index\.css"[^>]*>/;

if (!script.test(html) || !stylesheet.test(html)) {
  throw new Error('Expected Vite entry assets index.js and index.css were not found.');
}

// Function replacements preserve literal dollar signs in bundled code and CSS.
// Closing tags inside the code are escaped: servers with live reload put their script before the first one.
const standaloneHTML = html
  .replace(script, () => `<script type="module">${js.replaceAll('</', '<\\/')}</script>`)
  .replace(stylesheet, () => `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`)
  .replaceAll('"/icons/', '"public/icons/')
  .replace('"/manifest.webmanifest"', '"public/manifest.webmanifest"');

fs.writeFileSync(new URL('../index.html', import.meta.url), standaloneHTML);
console.log(`Standalone index.html: ${(Buffer.byteLength(standaloneHTML) / 1024).toFixed(2)} KiB`);
