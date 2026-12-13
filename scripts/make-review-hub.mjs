// Builds a multi-page review bundle from `out/` for a claude.ai Artifact:
// each page becomes pages/<id>.html (full document, assets made relative) and
// the hub index (written separately) shows them in a frame with approve/notes.
// Usage: node scripts/make-review-hub.mjs <dst> id=route [id=route ...]
import fs from 'node:fs';
import path from 'node:path';

const [dst, ...pairs] = process.argv.slice(2);
const pages = pairs.map((p) => p.split('='));
const ASSETS = ['brand', 'photos', 'courses'];
fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(path.join(dst, 'pages'), { recursive: true });
fs.cpSync('out/_next', path.join(dst, 'next'), { recursive: true });
for (const d of ASSETS) if (fs.existsSync(`out/${d}`)) fs.cpSync(`out/${d}`, path.join(dst, d), { recursive: true });

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
// JS chunks resolve from the page (pages/x.html), so assets sit one level up.
const up = (s) =>
  ASSETS.reduce((acc, d) => acc.replace(new RegExp(`(["'\`(])/${d}/`, 'g'), `$1../${d}/`), s)
    .replaceAll('"/_next/', '"../next/')
    .replaceAll('/_next/', '/next/');
for (const f of walk(path.join(dst, 'next'))) {
  if (f.endsWith('.js')) fs.writeFileSync(f, up(fs.readFileSync(f, 'utf8')).replaceAll('\uFFFD', '\\uFFFD'));
  if (f.endsWith('.css')) fs.writeFileSync(f, fs.readFileSync(f, 'utf8'));
  if (f.endsWith('.woff') || (f.endsWith('.woff2') && !/-latin-[0-9]|manrope-latin-/.test(f))) fs.rmSync(f);
}
for (const [id, route] of pages) {
  const file = path.join('out', route.replace(/^\//, ''), 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  html = up(html.replaceAll('"/_next/', '"../next/').replaceAll('\\"/_next/', '\\"../next/'));
  html = html.replace(/(["'(])\/(brand|photos|courses)\//g, '$1../$2/');
  fs.writeFileSync(path.join(dst, 'pages', `${id}.html`), html);
}
console.log('review bundle written to', dst, pages.map((p) => p[0]).join(', '));
