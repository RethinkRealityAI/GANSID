import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

/** Server-only: read a disorder's Markdown body and split it into sections for the page and its contents list. */
export function loadDisorderBody(slug: string) {
  const md = fs.readFileSync(path.join(process.cwd(), 'src/content/disorders', `${slug}.md`), 'utf8');
  const chunks = md.split(/^## /m);
  const intro = chunks[0].trim();
  const sections = chunks.slice(1).map((c) => {
    const nl = c.indexOf('\n');
    const title = c.slice(0, nl).trim();
    const id = title
      .toLowerCase()
      .replace(/[’']/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    return { id, title, html: marked.parse(c.slice(nl + 1).trim(), { async: false }) as string };
  });
  return { introHtml: intro ? (marked.parse(intro, { async: false }) as string) : '', sections };
}
