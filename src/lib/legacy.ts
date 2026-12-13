import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { buttonClass } from '@/components/ui/button';
import { replacedPages } from '@/content/replaced';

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

/** Paths the new site already serves with a designed page of the same address. */
const TAKEN = new Set(['/', '/news', '/programs', '/get-involved', '/resources']);

/** Theme demo profiles (Lorem ipsum) and a test page: never part of GANSID's content. */
const NOT_CONTENT = (p: LegacyPage) => p.kind === 'member-org' || p.path === '/2100-2';

/** Old pages a redesigned page now carries: their address redirects there (see content/replaced.ts). */
const REPLACED = new Map(replacedPages.map((r) => [r.from, r.to]));

let all: LegacyPage[] | null = null;
function allPages() {
  if (!all) all = (JSON.parse(fs.readFileSync(path.join(ROOT, 'content.json'), 'utf8')) as LegacyPage[]).filter((p) => !NOT_CONTENT(p));
  return all;
}

let cache: LegacyPage[] | null = null;
/** Old pages published at their own address. */
export function legacyPages(): LegacyPage[] {
  if (!cache) cache = allPages().filter((p) => !TAKEN.has(p.path) && !REPLACED.has(p.path));
  return cache;
}

/** Any old page by its old path, including ones a redesigned page now shows. */
export function legacyPageByPath(p: string) {
  return allPages().find((x) => x.path === p);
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
  '/gansid-annual-congress-host-bid-form': '/forms/congress-host-bid/',
  '/congress-2026/contact-us-2': '/forms/congress-contact/',
  '/sponsors-form': '/forms/sponsors/',
  '/abstracts-submission-form': '/forms/abstracts/',
  '/global-gathering-registration-page': '/forms/global-gathering-2023/',
};

const yt = (id: string, title: string) =>
  `\n\n<figure class="legacy-video"><div class="legacy-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="${title.replace(/"/g, '&quot;')}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>${title ? `<figcaption>${title}</figcaption>` : ''}</figure>\n\n`;

const frame = (src: string, title: string) =>
  `\n\n<figure class="legacy-embed"><iframe src="${src}" title="${title.replace(/"/g, '&quot;')}" loading="lazy" allowfullscreen></iframe><figcaption><a href="${src}" target="_blank" rel="noopener noreferrer">Open ${title || 'this'} in a new tab</a></figcaption></figure>\n\n`;

// Known errors on the old site, corrected here (and only here) so the archived
// text in content/legacy stays an exact copy of what the old site showed.
const CORRECTIONS: { path?: string; from: string; to: string }[] = [
  // The old team page showed Nafanta's headshot above Megan Buckie Adediran's bio.
  {
    path: '/the-team',
    from: '![Nafanta Headshot](https://inheritedblooddisorders.world/wp-content/uploads/2026/09/Nafanta-Headshot-247x300.jpeg)\n\n### Megan',
    to: '![Megan Adediran](https://inheritedblooddisorders.world/wp-content/uploads/2023/08/bio-Megan-Adediran.png)\n\n### Megan',
  },
  // Typo in the old site's address (one "d" missing).
  { from: 'inheritedbloodisorders.world', to: 'inheritedblooddisorders.world' },
];

export function correctLegacyMarkdown(path: string, md: string) {
  let s = md;
  for (const c of CORRECTIONS) if (!c.path || c.path === path) s = s.split(c.from).join(c.to);
  return s;
}

/**
 * Some old table cells contain a literal "|" (e.g. "Mr. Ekawat Suwantaroj | Hemophilia Club of
 * Thailand"). Markdown reads it as a new column and drops the extra columns, losing the words, so
 * a row wider than its header has its extra cells joined back into the last one.
 */
function mendTables(md: string) {
  const split = (l: string) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|');
  let width = 0;
  return md
    .split('\n')
    .map((l) => {
      if (!l.trim().startsWith('|')) { width = 0; return l; }
      const c = split(l);
      if (!width) { width = c.length; return l; }
      if (c.length <= width) return l;
      const merged = [...c.slice(0, width - 1), c.slice(width - 1).join('\\|')];
      return `| ${merged.map((x) => x.trim()).join(' | ')} |`;
    })
    .join('\n');
}

export function cleanLegacyMarkdown(md: string) {
  let s = mendTables(md);
  // Old absolute links and media become site-relative (media is served from /wp-content/uploads).
  // Only in link and image addresses: a URL written out in the text stays as written.
  s = s.replace(/\]\(\s*<?https?:\/\/(?:www\.)?inheritedblooddisorders\.world/g, '](');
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

const MULTI_FORM: Record<string, { href: string; label: string }[]> = {
  '/congress-2026/opportunities': [
    { href: '/forms/knowledge-on-display/', label: 'Knowledge on Display form' },
    { href: '/forms/peoples-choice-gallery/', label: 'People’s Choice Gallery form' },
  ],
};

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

// ---- Old Gravity Forms --------------------------------------------------------
// The scrape captured each form as loose text (field labels, every option, a
// 250-country list, date pickers). The form itself is rebuilt under /forms; on
// the archived page that widget text is replaced by one "Open the form" button.
// Prose around and inside the form (intros, instructions, terms) is kept.

const FORM_SLOT = 'LEGACYFORMSLOT';
const WIDGET_WORDS = new Set([
  'First', 'Last', 'Middle', 'Suffix', 'Prefix', 'Name', 'Email', 'Phone', 'Address', 'Street Address', 'Address Line 2',
  'City', 'State / Province / Region', 'ZIP / Postal Code', 'Country', 'Enter Email', 'Confirm Email', 'Column 1',
  'Column 2', 'Column 3', 'Add Remove', 'CAPTCHA', 'Total', 'Price', 'Quantity', 'Credit Card', 'Yes', 'No',
  'This field is hidden when viewing the form', 'Drop files here or Select Files', 'MasterCard', 'Visa',
  'Card Number', 'Expiration Date', 'Security Code', 'Cardholder Name',
]);
const WIDGET_START = /^(AfghanistanAlbania|Dr\.MissMr|Mr\.Mrs\.|MonthMonth|DayDay|YearYear|Max\. file size|Accepted file types|Drop files here|Supported Credit Cards)/;

let formWords: Map<string, Set<string>> | null = null;
function formLabels(pagePath: string) {
  if (!formWords) {
    formWords = new Map();
    let cur: Set<string> | null = null;
    for (const line of fs.readFileSync(path.join(ROOT, 'forms.md'), 'utf8').split('\n')) {
      const head = line.match(/^## .* — `([^`]+)`/);
      if (head) {
        cur = formWords.get(head[1]) ?? new Set();
        formWords.set(head[1], cur);
        continue;
      }
      if (!cur || !line.startsWith('- ')) continue;
      const item = line.slice(2);
      const text = item.match(/^_\(text\)_ (.*)/);
      if (text) { cur.add(norm(text[1])); continue; }
      const field = item.match(/^\*\*(.*?)\*?\*\* \((\w+)\)(?: — options: (.*))?/);
      if (field) {
        cur.add(norm(field[1].replace(/\*+$/, '')));
        field[3]?.split('; ').forEach((o) => cur!.add(norm(o)));
      }
    }
  }
  return formWords.get(pagePath) ?? new Set<string>();
}
function norm(l: string) {
  return l.replace(/\(Required\)/g, '').replace(/[#*]/g, '').trim();
}

export function stripFormWidgets(pagePath: string, md: string) {
  const labels = formLabels(pagePath);
  if (!labels.size) return md;
  // The plugin's own setup tip was left on one form; it was never meant to be public.
  md = md.replace(/### Next Steps: Sync an Email Add-On\n\n[^\n]*Delete this tip before you publish the form\.\n*/, '');
  const lines = md.split('\n');
  const kind = lines.map((l): boolean | null => {
    const n = norm(l);
    if (!n) return null;
    if (WIDGET_WORDS.has(n) || labels.has(n) || WIDGET_START.test(n) || l.includes('(Required)')) return true;
    // A long label the page wrapped onto two lines.
    return n.length >= 20 && [...labels].some((label) => label.length > n.length && label.includes(n));
  });
  const out: string[] = [];
  for (let i = 0; i < lines.length; ) {
    if (!kind[i]) { out.push(lines[i]); i++; continue; }
    // A run of widget lines, allowing blank lines and a few short stray lines (option text
    // the inventory did not list). Prose (a long line or a heading) ends the run.
    let last = i, gap = 0, count = 0;
    for (let j = i; j < lines.length; j++) {
      if (kind[j] === null) continue;
      if (kind[j]) { last = j; gap = 0; count++; continue; }
      if (++gap > 6 || lines[j].length > 60 || /^#|^- |^\d+\./.test(lines[j])) break;
    }
    // One or two matching lines inside prose (a heading that shares a field's words) are not a form.
    if (count < 3) { out.push(lines[i]); i++; continue; }
    out.push('', FORM_SLOT, '');
    i = last + 1;
  }
  return out.join('\n');
}

export function renderLegacy(p: LegacyPage) {
  let md = cleanLegacyMarkdown(stripFormWidgets(p.path, correctLegacyMarkdown(p.path, p.markdown || '')));
  // The page's own H1/H2 title is shown in the header, not repeated in the body.
  md = md.replace(/^#{1,2} [^\n]*\n+/, (h) => (h.replace(/^#+\s*/, '').trim() === (p.h1 || p.title).trim() ? '' : h));
  const html = (marked.parse(md, { async: false }) as string)
    // Written-out GANSID URLs that the renderer turned into links stay on this site.
    .replace(/href="https?:\/\/(?:www\.)?inheritedblooddisorders\.world/g, 'href="')
    .replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"')
    .replace(/<img /g, '<img loading="lazy" ');
  // One button per form on the page (the Congress opportunities page holds two forms);
  // a single form's text can be split by prose, so extra slots are dropped.
  const forms = MULTI_FORM[p.path] ?? (FORM_FOR_PATH[p.path] ? [{ href: FORM_FOR_PATH[p.path], label: 'Open the form' }] : []);
  let n = 0;
  return html
    .replace(new RegExp(`<p>${FORM_SLOT}</p>`, 'g'), () => {
      const f = forms[n++];
      return f ? `<p class="legacy-form-cta"><a href="${f.href}" class="${buttonClass('primary')} no-underline">${f.label}</a></p>` : '';
    })
    .replace(/href="(\/[^"#?]*?)\/?(["#?])/g, (m, path, end) => {
      const to = LINK_FIXES[path] ?? REPLACED.get(path);
      return to ? `href="${to}${end === '"' ? '"' : end}` : m;
    });
}

/** Breadcrumb from the old menu position ("About Us › Regional Networks › …"). */
export function legacyCrumbs(p: LegacyPage) {
  return (p.nav || '').split(' › ').filter(Boolean).slice(0, -1);
}
