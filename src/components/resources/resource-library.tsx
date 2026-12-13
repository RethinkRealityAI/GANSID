'use client';

import { useEffect, useMemo, useState } from 'react';
import { YtThumb } from '@/components/media/yt-thumb';
import { ButtonChip, buttonClass } from '@/components/ui/button';
import { FilterChip, SearchField, matches, useUrlFilters } from '@/components/ui/filters';
import { CloseButton, Sheet } from '@/components/ui/sheet';
import { resourceGroups, resourceTypes, type Resource, type ResourceGroup, type ResourceType } from '@/content/pages/resources';

const ONE: Record<ResourceType, string> = Object.fromEntries(resourceTypes.map((t) => [t.id, t.one])) as Record<ResourceType, string>;
const TYPE_DOT: Record<ResourceType, string> = {
  video: 'bg-red',
  presentation: 'bg-navy',
  podcast: 'bg-teal',
  toolkit: 'bg-coral',
  guideline: 'bg-crimson',
  report: 'bg-ink',
};
/** Cards are tinted by format, so a scan of the grid shows what kind of thing each item is. */
const TYPE_TINT: Record<ResourceType, string> = {
  video: 'from-red via-crimson to-[#3a0d12]',
  presentation: 'from-navy via-navy-deep to-[#0b1220]',
  podcast: 'from-teal via-[#0a5a6e] to-[#06232b]',
  toolkit: 'from-coral via-red to-crimson',
  guideline: 'from-[#5a1a22] via-[#2a1215] to-black',
  report: 'from-navy via-[#22396a] to-teal',
};
const groupLabel = (g: ResourceGroup) => resourceGroups.find((x) => x.id === g)?.label ?? '';

function Glyph({ type }: { type: ResourceType }) {
  const d: Record<ResourceType, string> = {
    video: 'M9 7.5v9l7.5-4.5z',
    presentation: 'M7 4.5h7l3.5 3.5v11.5h-10.5zM14 4.5v3.5h3.5M9.5 12.5h5M9.5 15.5h5',
    podcast: 'M12 4.5a3 3 0 0 1 3 3v4.5a3 3 0 0 1-6 0V7.5a3 3 0 0 1 3-3zM6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v2.5',
    toolkit: 'M5.5 5.5h5.5v5.5H5.5zM13 5.5h5.5v5.5H13zM5.5 13h5.5v5.5H5.5zM13 13h5.5v5.5H13z',
    guideline: 'M7 4.5h10v15H7zM9.5 8.5h5M9.5 11.5h5M9.5 14.5h3',
    report: 'M6 18.5V11M10 18.5V7M14 18.5v-5M18 18.5V5',
  };
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill={type === 'video' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={d[type]} />
    </svg>
  );
}

/** The tinted visual used on cards and in the modal when there is nothing to play. `thumb` is the small square used on phones. */
function Visual({ r, size = 'card' }: { r: Resource; size?: 'card' | 'big' | 'thumb' }) {
  const big = size === 'big';
  const thumb = size === 'thumb';
  const shape = big ? 'aspect-[16/7]' : thumb ? 'size-full min-h-24' : 'aspect-[2/1]';
  return (
    <span className={`relative isolate block overflow-hidden bg-gradient-to-br ${TYPE_TINT[r.type]} ${shape}`}>
      {r.video?.kind === 'youtube' && <YtThumb id={r.video.id} lazy={!big} className="absolute inset-0 -z-10 size-full object-cover" />}
      <span aria-hidden="true" className="absolute -right-10 -bottom-16 -z-10 size-56 rounded-full bg-white/12 blur-2xl" />
      {!thumb && (
        <span aria-hidden="true" className={`absolute right-5 bottom-1 -z-10 font-display leading-none font-bold text-white/10 select-none ${big ? 'text-[6rem]' : 'text-[3.75rem]'}`}>
          {ONE[r.type]}
        </span>
      )}
      <span
        className={`glass-dark absolute grid place-items-center rounded-full text-white ${big || thumb ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' : 'top-4 left-4'} ${big ? 'size-16' : thumb ? 'size-11' : 'size-12'}`}
      >
        <Glyph type={r.type} />
      </span>
    </span>
  );
}

function ResourceModal({ r, items, onPick }: { r: Resource; items: Resource[]; onPick: (id: string) => void }) {
  const [copied, setCopied] = useState(false);
  const related = items.filter((x) => x.group === r.group && x.id !== r.id).slice(0, 3);
  const g = resourceGroups.find((x) => x.id === r.group);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div key={r.id} className="pick-in">
      <div className="overflow-hidden rounded-t-[1.75rem] bg-ink">
        {r.video?.kind === 'file' ? (
          <video controls preload="metadata" playsInline className="aspect-video w-full bg-black">
            <source src={r.video.url} />
          </video>
        ) : r.video?.kind === 'youtube' ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${r.video.id}?rel=0`}
            title={r.title}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="aspect-video w-full"
          />
        ) : (
          <Visual r={r} size="big" />
        )}
      </div>
      <div className="p-6 md:p-8">
        <p className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.12em] text-ink-soft uppercase">
          <span aria-hidden="true" className={`size-1.5 rounded-full ${TYPE_DOT[r.type]}`} />
          {ONE[r.type]}
          <span aria-hidden="true">·</span>
          {groupLabel(r.group)}
          {r.date && (
            <>
              <span aria-hidden="true">·</span>
              {r.date}
            </>
          )}
        </p>
        <h2 id="res-title" className="heading-xl mt-3 text-balance">
          {r.title}
        </h2>
        {r.source && <p className="mt-2 text-ink-soft">From {r.source}</p>}
        {r.summary && <p className="mt-3 max-w-2xl text-ink/80">{r.summary}</p>}

        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-ink/8 text-sm sm:grid-cols-3">
          <div className="bg-mist px-4 py-3">
            <dt className="text-xs font-bold text-ink-soft">Format</dt>
            <dd className="mt-0.5 font-semibold">{r.file?.formatLabel ?? (r.video?.kind === 'youtube' ? 'YouTube video' : 'Online')}</dd>
          </div>
          <div className="bg-mist px-4 py-3">
            <dt className="text-xs font-bold text-ink-soft">Covers</dt>
            <dd className="mt-0.5 font-semibold">{g?.covers}</dd>
          </div>
          <div className="col-span-2 bg-mist px-4 py-3 sm:col-span-1">
            <dt className="text-xs font-bold text-ink-soft">Language</dt>
            <dd className="mt-0.5 font-semibold">{r.languages?.join(', ') ?? 'English'}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {r.file && (
            <a href={r.file.url} download target="_blank" rel="noopener noreferrer" className={buttonClass('primary')}>
              <span>Download</span>
              <ButtonChip icon="down" />
            </a>
          )}
          {r.link && (
            <a href={r.link.url} target="_blank" rel="noopener noreferrer" className={buttonClass(r.file ? 'ghost' : 'primary')}>
              <span>{r.link.label}</span>
              <ButtonChip variant={r.file ? 'ghost' : 'primary'} icon="out" />
            </a>
          )}
          <button type="button" onClick={copy} className="h-11 rounded-full px-4 text-[0.9375rem] font-semibold text-ink-soft ring-1 ring-ink/10 transition hover:text-ink hover:ring-ink/30">
            {copied ? 'Link copied' : 'Copy link'}
          </button>
        </div>

        {related.length > 0 && (
          <div className="mt-8 border-t border-ink/8 pt-6">
            <p className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">More on {groupLabel(r.group).toLowerCase()}</p>
            <ul className="mt-3 space-y-1">
              {related.map((x) => (
                <li key={x.id}>
                  <button type="button" onClick={() => onPick(x.id)} className="group flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left hover:bg-mist">
                    <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${TYPE_DOT[x.type]}`} />
                    <span className="flex-1 font-semibold">{x.title}</span>
                    <span aria-hidden="true" className="text-ink-soft transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Search, filter by disorder family and format, then open an item in a
 * modal to watch, read or download it. Filters live in the URL; an open
 * item is #resource-<id>, so a link can point straight at it.
 */
export function ResourceLibrary({ items }: { items: Resource[] }) {
  const [f, set, reset] = useUrlFilters({ q: '', group: '', type: '' });
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const m = /^#resource-(.+)$/.exec(window.location.hash);
    if (m && items.some((r) => r.id === m[1])) setOpen(m[1]);
  }, [items]);
  useEffect(() => {
    const base = `${window.location.pathname}${window.location.search}`;
    if (open) history.replaceState(history.state, '', `${base}#resource-${open}`);
    else if (window.location.hash.startsWith('#resource-')) history.replaceState(history.state, '', base);
  }, [open]);

  const hit = (r: Resource, ignore?: 'group' | 'type') =>
    (ignore === 'group' || !f.group || r.group === f.group) &&
    (ignore === 'type' || !f.type || r.type === f.type) &&
    matches(f.q, r.title, r.summary, r.source, groupLabel(r.group), resourceGroups.find((g) => g.id === r.group)?.covers, ONE[r.type]);

  const list = items.filter((r) => hit(r));
  const types = useMemo(() => resourceTypes.filter((t) => items.some((r) => r.type === t.id)), [items]);
  const g = resourceGroups.find((x) => x.id === f.group);
  const filtered = Boolean(f.q || f.group || f.type);
  const current = items.find((r) => r.id === open);

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <SearchField value={f.q} onChange={(v) => set('q', v)} label="Search resources" placeholder="Search videos, toolkits, presentations" />
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0" role="group" aria-label="Filter by format">
          <FilterChip on={!f.type} onClick={() => set('type', '')}>
            All formats
          </FilterChip>
          {types.map((t) => (
            <FilterChip key={t.id} on={f.type === t.id} onClick={() => set('type', f.type === t.id ? '' : t.id)} count={items.filter((r) => r.type === t.id && hit(r, 'type')).length}>
              {t.label}
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)]">
        {/* Disorder rail */}
        <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
          <p className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">Disorder</p>
          <div role="group" aria-label="Filter by disorder" className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {[{ id: '' as const, label: 'Everything' }, ...resourceGroups].map((x) => {
              const on = f.group === x.id;
              const n = items.filter((r) => (!x.id || r.group === x.id) && hit(r, 'group')).length;
              return (
                <button
                  key={x.id || 'any'}
                  type="button"
                  aria-pressed={on}
                  onClick={() => set('group', x.id)}
                  className={`flex shrink-0 items-center justify-between gap-3 rounded-full px-3.5 py-1.5 text-left text-sm font-bold whitespace-nowrap transition lg:rounded-xl lg:px-3 lg:py-2 lg:whitespace-normal ${
                    on ? 'bg-ink text-white' : 'text-ink-soft ring-1 ring-ink/10 hover:bg-white hover:text-ink lg:ring-0'
                  }`}
                >
                  {x.label}
                  <span className={`tabular-nums ${on ? 'text-white/60' : n === 0 ? 'text-ink-soft/40' : 'text-ink-soft/70'}`}>{n}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex items-center justify-between gap-4">
            <p aria-live="polite" className="text-sm text-ink-soft">
              {list.length} {list.length === 1 ? 'resource' : 'resources'}
              {g ? ` · ${g.covers}` : ''}
            </p>
            {filtered && (
              <button type="button" onClick={reset} className="text-sm font-bold text-red underline decoration-red/30 underline-offset-4 hover:decoration-red">
                Clear filters
              </button>
            )}
          </div>

          {list.length === 0 ? (
            <div className="mt-4 rounded-[1.75rem] border-2 border-dashed border-ink/10 p-8 md:p-12">
              <p className="heading-lg">{f.q ? 'Nothing matches that search' : 'Nothing here yet'}</p>
              <p className="mt-2 max-w-lg text-ink-soft">
                {f.q
                  ? 'Try a shorter search, or clear the filters to see the whole library.'
                  : 'GANSID is still building this part of the library. Guidelines, presentations and videos will be added as they are published.'}
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                {filtered && (
                  <button type="button" onClick={reset} className="font-bold text-ink underline underline-offset-4">
                    Show everything
                  </button>
                )}
                {g?.disorderHref && !f.q && (
                  <a href={g.disorderHref} className="inline-flex items-center gap-2 font-bold text-red hover:text-ink">
                    Read about {g.covers.toLowerCase()} <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </div>
          ) : (
            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
              {list.map((r, i) => (
                <li key={r.id} className="pick-in" style={{ animationDelay: `${Math.min(i, 6) * 40}ms` }}>
                  <button
                    type="button"
                    onClick={() => setOpen(r.id)}
                    aria-haspopup="dialog"
                    className="lift group flex h-full w-full overflow-hidden rounded-[1.5rem] bg-white text-left ring-1 ring-ink/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:flex-col"
                  >
                    <span className="w-24 shrink-0 sm:hidden">
                      <Visual r={r} size="thumb" />
                    </span>
                    <span className="hidden sm:block">
                      <Visual r={r} />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                      <span className="flex items-center gap-2 text-xs font-bold text-ink-soft">
                        <span aria-hidden="true" className={`size-1.5 rounded-full ${TYPE_DOT[r.type]}`} />
                        {ONE[r.type]} · {groupLabel(r.group)}
                      </span>
                      <span className="mt-2 block text-[1.05rem] leading-snug font-bold text-balance">{r.title}</span>
                      {r.summary && <span className="mt-2 line-clamp-2 text-sm text-ink-soft">{r.summary}</span>}
                      <span className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm">
                        <span className="whitespace-nowrap text-ink-soft">{r.file?.formatLabel ?? (r.video?.kind === 'youtube' ? 'YouTube' : r.date ?? 'Online')}</span>
                        <span className="inline-flex items-center gap-1.5 font-bold text-red">
                          {r.file ? (
                            <>
                              Preview<span className="hidden sm:inline">&nbsp;and download</span>
                            </>
                          ) : (
                            'Open'
                          )}
                          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                            →
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <Sheet open={Boolean(current)} onClose={() => setOpen(null)} labelledBy="res-title" className="relative my-6 w-[min(48rem,calc(100vw-1.5rem))] rounded-[1.75rem] bg-white shadow-[0_40px_100px_-40px_rgb(0_0_0/0.6)]">
        {current && (
          <>
            <div className="absolute top-4 right-4 z-10">
              <CloseButton onClick={() => setOpen(null)} light />
            </div>
            <ResourceModal r={current} items={items} onPick={setOpen} />
          </>
        )}
      </Sheet>
    </div>
  );
}
