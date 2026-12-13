import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

/**
 * Server-only: the old WordPress site's pages, word for word, from the content
 * archive in content/legacy (captured 19 Nov 2026). Every old page that has
 * text is published at its original address, so old links keep working and no
 * wording is lost. Only widget debris (expired Instagram feed, YouTube-feed
 * counters, "Load more" script links) is removed; the words are untouched.
 */

export type LegacyPage = {
  path: string;
  kind: string;
  section: string;
  title: string;
  h1: string;
  meta_description?: string;
  nav?: string;
  markdown: string;
  embeds?: string[];
  images?: { src: string; alt: string }[];
  forms?: { action: string }[];
};

const ROOT = path.join(process.cwd(), 'content/legacy');
const OLD = /https?:\/\/(?:www\.)?inheritedblooddisorders\.world/g;

/** Paths the new site already serves with a designed page of the same address. */
const TAKEN = new Set(['/', '/news', '/programs', '/get-involved', '/resources']);

/** Theme demo profiles (Lorem ipsum) and a test page: never part of GANSID's content. */
const NOT_CONTENT = (p: LegacyPage) => p.kind === 'member-org' || p.path === '/2100-2';

let cache: LegacyPage[] | null = null;
export function legacyPages(): LegacyPage[] {
  if (!cache) {
    const all = JSON.parse(fs.readFileSync(path.join(ROOT, 'content.json'), 'utf8')) as LegacyPage[];
    cache = all.filter((p) => !NOT_CONTENT(p) && !TAKEN.has(p.path));
  }
  return cache;
}

export function legacyPage(p: string) {
  const key = '/' + p.replace(/^\/+|\/+$/g, '');
  return legacyPages().find((x) => x.path === key);
}

/** Rebuilt forms, by the old page that held the Gravity Form. */
export const FORM_FOR_PATH: Record<string, string> = {
  '/primary-membership-form': '/forms/membership/',
  '/apply-for-membership': '/forms/membership/',
  '/be-an-affiliate-form': '/forms/affiliate/',
  '/become-a-volunteer': '/forms/volunteer/',
  '/sign-up-for-gansids-newsletter': '/forms/newsletter/',
  '/share-your-story': '/forms/organization-story/',
  '/my-clinician-story': '/forms/clinician-story/',
  '/submit-your-story': '/forms/clinician-story/',
  '/a-call-for-mentors': '/forms/mentor/',
  '/mentee-opportunities': '/forms/mentee/',
  '/clinician-regional-forum': '/forms/clinician-forum/',
  '/clinician-global-forum': '/forms/clinician-forum/',
  '/proposal-submission-form': '/forms/project-proposal/',
};

const yt = (id: string, title: string) =>
  `\n\n<figure class="legacy-video"><div class="legacy-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="${title.replace(/"/g, '&quot;')}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>${title ? `<figcaption>${title}</figcaption>` : ''}</figure>\n\n`;

const frame = (src: string, title: string) =>
  `\n\n<figure class="legacy-embed"><iframe src="${src}" title="${title.replace(/"/g, '&quot;')}" loading="lazy" allowfullscreen></iframe><figcaption><a href="${src}" target="_blank" rel="noopener noreferrer">Open ${title || 'this'} in a new tab</a></figcaption></figure>\n\n`;

export function cleanLegacyMarkdown(md: string) {
  let s = md;
  // Old absolute links and media become site-relative (media is served from /wp-content/uploads).
  s = s.replace(OLD, '');
  // YouTube-feed widget cards: [![summary](placeholder)...counters...](watch?v=ID) → an embedded player.
  s = s.replace(
    /\[!\[([^\]]*)\]\([^)]*placeholder\.png\)[\s\S]*?\]\(https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})\)/g,
    (_m, alt: string, id: string) => yt(id, alt.trim()),
  );
  // Single-video widget: [YouTube Video …\n![summary](placeholder)](watch?v=ID) → a player (the summary follows as text).
  s = s.replace(
    /\[YouTube Video [A-Za-z0-9=]+\s*!\[[\s\S]*?\]\([^)]*placeholder\.png\)\]\(https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})\)/g,
    (_m, id: string) => yt(id, ''),
  );
  // Plain YouTube embeds.
  s = s.replace(/\[Embedded: ([^\]]*)\]\(https:\/\/www\.youtube\.com\/embed\/([\w-]{11})[^)]*\)/g, (_m, t: string, id: string) => yt(id, t));
  // Other embeds (Canva, Framer, registration, trial viewer, self-hosted video).
  s = s.replace(/\[Embedded: ([^\]]*)\]\(([^)\s]+)\)/g, (_m, t: string, src: string) => frame(src, t));
  // Widget debris.
  s = s.replace(/^\[Load More\.\.\.\]\(javascript:void\(0\);?\)\s*$/gm, '');
  s = s.replace(/^This video is private\.\s*$/gm, '');
  s = s.replace(/^\[Subscribe\]\(https:\/\/www\.youtube\.com\/channel\/[^)]+\)\s*$/gm, '');
  // Expired Instagram feed (its images now return 403): drop the whole widget.
  const ig = s.indexOf('[![iblooddisorders](');
  if (ig >= 0) {
    const last = s.lastIndexOf('instagram.com');
    const cut = s.indexOf('\n', last);
    s = s.slice(0, ig) + (cut >= 0 ? s.slice(cut + 1) : '');
  }
  s = s.replace(/^\[[^\]]*\]\(https:\/\/[^)]*cdninstagram[^)]*\)\s*$/gm, '');
  s = s.replace(/\n{3,}/g, '\n\n');
  return s.trim();
}

// Old-site links that pointed at a path WordPress redirected (or at the
// wrong nesting). Each maps to the page that actually holds that content.
const LINK_FIXES: Record<string, string> = {
  '/roundtable-at-ash': '/events/roundtable-at-ash/',
  '/e-course-author': '/e-course-authors/',
  '/global-gathering-registration': '/global-gathering-registration-page/',
  '/sickle-cell-disease-2': '/hemoglobinopathies/sickle-cell-disease-2/',
  '/sickle-cell-disease-2/podcasts-and-videos-for-sickle-cell-disease':
    '/hemoglobinopathies/sickle-cell-disease-2/podcasts-and-videos-for-sickle-cell-disease/',
  '/contact-us-2': '/congress-2026/contact-us-2/',
  '/inherited-red-blood-cell-enzymopathy-disorders/glucose-6-phosphate-dehydrogenase-disorder':
    '/resources/inherited-red-blood-cell-enzymopathy-disorders/glucose-6-phosphate-dehydrogenase-disorder/',
  '/presentations-for-bleeding-disorder': '/resources/bleeding-disorders/presentations-for-bleeding-disorder/',
  '/podcasts-and-videos-for-bleeding-disorder': '/resources/bleeding-disorders/podcasts-and-videos-for-bleeding-disorder/',
};

export function renderLegacy(p: LegacyPage) {
  let md = cleanLegacyMarkdown(p.markdown || '');
  // The page's own H1/H2 title is shown in the header, not repeated in the body.
  md = md.replace(/^#{1,2} [^\n]*\n+/, (h) => (h.replace(/^#+\s*/, '').trim() === (p.h1 || p.title).trim() ? '' : h));
  const html = (marked.parse(md, { async: false }) as string)
    .replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"')
    .replace(/<img /g, '<img loading="lazy" ');
  return html.replace(/href="(\/[^"#?]*?)\/?(["#?])/g, (m, path, end) =>
    LINK_FIXES[path] ? `href="${LINK_FIXES[path]}${end === '"' ? '"' : end}` : m);
}

/** Breadcrumb from the old menu position ("About Us › Regional Networks › …"). */
export function legacyCrumbs(p: LegacyPage) {
  return (p.nav || '').split(' › ').filter(Boolean).slice(0, -1);
}
