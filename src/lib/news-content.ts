import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { cleanLegacyMarkdown, correctLegacyMarkdown, legacyPageByPath } from '@/lib/legacy';

/**
 * Server-only: read an article's Markdown. A leading image becomes the lead
 * image instead of the first thing in the body.
 *
 * Posts carried over from the earlier site (`source`, their old address) use the
 * old post's own text from the content archive, word for word; the .md file in
 * src/content/news is the fallback and the place for new posts.
 */
export function loadArticle(slug: string, source?: string) {
  const old = source ? legacyPageByPath(source.replace(/\/$/, '')) : undefined;
  let md = old
    ? cleanLegacyMarkdown(correctLegacyMarkdown(old.path, old.markdown || '')).trim()
    : fs.readFileSync(path.join(process.cwd(), 'src/content/news', `${slug}.md`), 'utf8').trim();
  // The old post's first heading repeats its title (shown above the article); drop it.
  if (old) md = md.replace(/^#{1,2} [^\n]*\n+/, (h) => (norm(h) === norm(old.title) || norm(h) === norm(old.h1) ? '' : h));
  // An image wrapped in bold (**![..](..)**) is still the lead image.
  md = md.replace(/^\*\*(!\[[^\]]*\]\([^)]*\))\*\*/m, '$1');
  let lead: { src: string; alt: string } | undefined;
  // The first image, if it comes before any paragraph text, is the lead image.
  const m = md.match(/^((?:#{1,6} [^\n]*\n+)*)!\[([^\]]*)\]\(([^)\s]+)[^)]*\)\s*/);
  if (m) {
    lead = { alt: m[2], src: m[3] };
    md = m[1] + md.slice(m[0].length);
  }
  const html = (marked.parse(md, { async: false }) as string)
    .replace(/href="https?:\/\/(?:www\.)?inheritedblooddisorders\.world/g, 'href="')
    .replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"')
    .replace(/<img /g, '<img loading="lazy" ');
  const words = md.split(/\s+/).length;
  return { html, lead, minutes: Math.max(1, Math.round(words / 220)) };
}

function norm(s: string) {
  return s.replace(/^#+\s*/, '').replace(/[*_]/g, '').trim().toLowerCase();
}
