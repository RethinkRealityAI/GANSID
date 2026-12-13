import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { legacyPages } from '@/lib/legacy';

export const metadata: Metadata = {
  title: 'Site map',
  description: 'Every page on the GANSID website, including everything carried over from the earlier site.',
};

type NavItem = { label: string; href: string; children?: NavItem[] };

const OLD = /^https?:\/\/(?:www\.)?inheritedblooddisorders\.world/;
const local = (href: string) => (href === '#' ? null : href.replace(OLD, '') || '/');

/** Groups for the pages the old menu did not list, by the scrape's section. */
const GROUPS: { id: string; label: string; match: (s: string, k: string) => boolean }[] = [
  { id: 'congress', label: 'Congress archive', match: (s) => s === 'congress' },
  { id: 'people', label: 'Speakers, board and team profiles', match: (_s, k) => k === 'person' },
  { id: 'news', label: 'News and blog posts', match: (_s, k) => k === 'post' },
  { id: 'galleries', label: 'Photo galleries', match: (_s, k) => k === 'photo-gallery' },
  { id: 'resources', label: 'Resources', match: (s) => s === 'resources' || s === 'policies-and-guidelines' },
  { id: 'more', label: 'More pages', match: () => true },
];

function Tree({ items }: { items: NavItem[] }) {
  return (
    <ul className="mt-2 space-y-1.5 border-l border-black/10 pl-4">
      {items.map((i) => {
        const href = local(i.href);
        return (
          <li key={i.label + i.href}>
            {href ? <a href={href} className="hover:text-red">{i.label}</a> : <span className="font-semibold">{i.label}</span>}
            {i.children?.length ? <Tree items={i.children} /> : null}
          </li>
        );
      })}
    </ul>
  );
}

export default function SiteMapPage() {
  const nav = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content/legacy/navigation.json'), 'utf8')) as NavItem[];
  const inMenu = new Set<string>();
  const walk = (xs: NavItem[]) => xs.forEach((x) => { const h = local(x.href); if (h) inMenu.add(h.replace(/\/$/, '') || '/'); if (x.children) walk(x.children); });
  walk(nav);
  const rest = legacyPages().filter((p) => !inMenu.has(p.path));
  const grouped = GROUPS.map((g) => ({ ...g, pages: [] as typeof rest }));
  for (const p of rest) grouped.find((g) => g.match(p.section, p.kind))!.pages.push(p);
  for (const g of grouped) g.pages.sort((a, b) => a.title.localeCompare(b.title));

  return (
    <article aria-labelledby="sitemap-h" className="bg-paper pt-[calc(var(--header-h)+3rem)] pb-24">
      <div className="container-x">
        <h1 id="sitemap-h" className="display-md">Site map</h1>
        <p className="mt-4 max-w-2xl text-ink-soft">
          Every page on the site. The first list is the earlier website’s menu, kept as it was; the rest are its other pages.
        </p>
        <section aria-labelledby="menu-h" className="mt-12">
          <h2 id="menu-h" className="heading-lg">The earlier site’s menu</h2>
          <div className="mt-4 max-w-3xl text-[0.9375rem]">
            <Tree items={nav} />
          </div>
        </section>
        {grouped.filter((g) => g.pages.length).map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="mt-14">
            <h2 id={`${g.id}-h`} className="heading-lg">{g.label} <span className="text-ink-soft">({g.pages.length})</span></h2>
            <ul className="mt-4 grid gap-x-8 gap-y-1.5 text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-3">
              {g.pages.map((p) => (
                <li key={p.path}><a href={`${p.path}/`} className="hover:text-red">{p.title}</a></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
