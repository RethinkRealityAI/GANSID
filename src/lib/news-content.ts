import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

/**
 * Server-only: read an article's Markdown. A leading image becomes the lead
 * image instead of the first thing in the body.
 */
export function loadArticle(slug: string) {
  let md = fs.readFileSync(path.join(process.cwd(), 'src/content/news', `${slug}.md`), 'utf8').trim();
  let lead: { src: string; alt: string } | undefined;
  const m = md.match(/^!\[([^\]]*)\]\(([^)\s]+)[^)]*\)\s*/);
  if (m) {
    lead = { alt: m[1], src: m[2] };
    md = md.slice(m[0].length);
  }
  const html = (marked.parse(md, { async: false }) as string)
    .replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"')
    .replace(/<img /g, '<img loading="lazy" ');
  const words = md.split(/\s+/).length;
  return { html, lead, minutes: Math.max(1, Math.round(words / 220)) };
}
