'use client';

import { useMemo, useState } from 'react';
import { HubIconGlyph } from '@/components/page/blocks';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { newsCategories, type NewsCategory, type NewsItem } from '@/content/news';

const CAT_ICON: Record<NewsCategory, string> = {
  policy: 'Megaphone',
  treatments: 'FlaskConical',
  stories: 'Stethoscope',
  network: 'Globe',
  toolkits: 'Layers',
};
const CAT_TONE: Record<NewsCategory, string> = {
  policy: 'bg-blush text-red',
  treatments: 'bg-teal-soft text-teal',
  stories: 'bg-[#e8edf5] text-navy',
  network: 'bg-[#fdeee9] text-coral',
  toolkits: 'bg-mist text-ink',
};
const label = (c: NewsCategory) => newsCategories.find((x) => x.id === c)!.label;

export function NewsCard({ n }: { n: NewsItem }) {
  const href = n.href ?? `/news/${n.slug}`;
  const ext = href.startsWith('http');
  return (
    <a
      href={href}
      {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/8 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-ink/5"
    >
      <div className={`relative grid aspect-[16/9] place-items-center overflow-hidden ${CAT_TONE[n.category]}`}>
        <HubIconGlyph name={CAT_ICON[n.category]} className="size-10 opacity-60" />
        {n.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={n.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03]"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-2 text-xs font-bold text-ink-soft">
          <span className="text-red">{label(n.category)}</span>
          <span aria-hidden="true">·</span>
          <span>{n.date}</span>
        </p>
        <h3 className="heading-lg mt-3 group-hover:text-red">{n.title}</h3>
        <p className="mt-2 line-clamp-3 text-[0.95rem] text-ink-soft">{n.summary}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-bold text-ink">
          {ext ? 'Open on the current site' : n.href ? 'See more' : 'Read'}
          {ext ? <ArrowUpRight className="size-4" /> : <ArrowRight className="size-4" />}
        </span>
      </div>
    </a>
  );
}

/** Category filter plus a year-by-year list. Filtering keeps the year rail so time stays readable. */
export function NewsBrowser({ items }: { items: NewsItem[] }) {
  const [cat, setCat] = useState<NewsCategory | 'all'>('all');
  const shown = useMemo(() => items.filter((n) => cat === 'all' || n.category === cat).sort((a, b) => b.sort.localeCompare(a.sort)), [items, cat]);
  const years = [...new Set(shown.map((n) => n.sort.slice(0, 4)))];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter news by topic" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {[{ id: 'all' as const, label: 'Everything' }, ...newsCategories].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={cat === c.id}
              onClick={() => setCat(c.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap transition ${
                cat === c.id ? 'bg-ink text-white' : 'bg-white text-ink-soft ring-1 ring-ink/10 hover:text-ink'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <p role="status" className="text-sm text-ink-soft">
          {shown.length} {shown.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      <div className="mt-12 space-y-16">
        {years.map((y) => (
          <section key={y} aria-labelledby={`y-${y}`} className="grid grid-cols-1 gap-6 lg:grid-cols-[9rem_minmax(0,1fr)]">
            <h2 id={`y-${y}`} className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
              <span className="text-5xl font-bold text-transparent [-webkit-text-stroke:1.5px_var(--color-ink)] [font-family:var(--font-display)] lg:text-6xl">
                {y}
              </span>
            </h2>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {shown
                .filter((n) => n.sort.startsWith(y))
                .map((n) => (
                  <li key={n.slug}>
                    <NewsCard n={n} />
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
