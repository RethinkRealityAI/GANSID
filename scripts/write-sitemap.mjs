// After `next build`: write out/sitemap.xml (every built page), out/robots.txt and
// out/_redirects (old WordPress addresses whose content now lives on a redesigned page).
// Deploy previews (Netlify CONTEXT other than production) get a robots.txt that
// blocks crawlers, so preview URLs never compete with the real site in search.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OUT = 'out';
const SITE = (process.env.SITE_URL || 'https://inheritedblooddisorders.world').replace(/\/$/, '');
const SKIP = new Set(['/404/', '/_not-found/']);

const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === '_next' || name === 'wp-content') continue;
      walk(p);
    } else if (name === 'index.html') {
      const route = '/' + relative(OUT, dir).split(sep).filter(Boolean).map(encodeURIComponent).join('/');
      const url = route === '/' ? '/' : route + '/';
      if (!SKIP.has(url)) pages.push(url);
    }
  }
})(OUT);
pages.sort();

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(OUT, 'sitemap.xml'), xml);

const production = !process.env.CONTEXT || process.env.CONTEXT === 'production';
writeFileSync(
  join(OUT, 'robots.txt'),
  production ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n',
);
console.log(`sitemap.xml: ${pages.length} pages; robots.txt: ${production ? 'production' : 'blocks crawlers'}`);

// Old addresses → redesigned pages (content/legacy/redirects.json, from src/content/replaced.ts).
const redirects = JSON.parse(readFileSync('content/legacy/redirects.json', 'utf8'));
writeFileSync(
  join(OUT, '_redirects'),
  ['# Old WordPress addresses whose content now lives on a redesigned page.', ...redirects.map((r) => `${encodeURI(r.from)}  ${r.to}  301`)].join('\n') + '\n',
);
console.log(`_redirects: ${redirects.length} old addresses`);
