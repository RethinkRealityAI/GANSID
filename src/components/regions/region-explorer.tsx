'use client';

import { useId, useState } from 'react';
import { PersonPhoto } from '@/components/page/person-photo';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from '@/components/ui/icons';
import type { RegionEntry } from '@/content/pages/regions';

type DotMap = { latMax: number; latMin: number; width: number; height: number; d: string };

const HQ = { lat: 39.16, lng: -75.52 };
const SHORT: Record<string, string> = {
  afr: 'AFR',
  amn: 'Americas N.',
  acs: 'Central & South',
  car: 'Caribbean',
  sear: 'SEAR',
  eur: 'EUR',
  emr: 'EMR',
  wpr: 'WPR',
};
/** Labels sit to the side of the pin that has room. */
const LEFT = new Set(['acs', 'car', 'emr']);

/**
 * The eight regional networks on a flat dot map. Pins are filled where a
 * Regional Lead is in place and hollow where the role is open; choosing one
 * draws a line from the headquarters and opens that region's people, recent
 * activity and ways to connect. The tab row below the map does the same, so
 * the map is never the only way in.
 */
export function RegionExplorer({ entries, map }: { entries: RegionEntry[]; map: DotMap }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const r = entries[active];
  const pos = (p: { lat: number; lng: number }) => ({ x: p.lng + 180, y: map.latMax - p.lat });
  const hq = pos(HQ);
  const to = pos(r.at);
  const mid = { x: (hq.x + to.x) / 2, y: Math.min(hq.y, to.y) - Math.min(40, Math.abs(to.x - hq.x) * 0.28) - 6 };
  const filled = entries.filter((e) => e.leads.length).length;

  return (
    <div>
      {/* Map */}
      <div className="glass relative overflow-hidden rounded-[2rem] p-3 md:p-6">
        <div className="relative" style={{ aspectRatio: `${map.width} / ${map.height}` }}>
          <svg viewBox={`0 0 ${map.width} ${map.height}`} className="absolute inset-0 size-full" aria-hidden="true">
            <path d={map.d} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" className="text-ink/18" />
            <path
              key={r.id}
              d={`M${hq.x} ${hq.y} Q${mid.x} ${mid.y} ${to.x} ${to.y}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={0.6}
              strokeLinecap="round"
              strokeDasharray="1.6 1.6"
              className="region-arc text-red"
            />
            <circle cx={hq.x} cy={hq.y} r={1.4} className="fill-navy" />
          </svg>
          <span
            className="pointer-events-none absolute hidden -translate-y-1/2 pl-2.5 text-[0.65rem] font-bold tracking-[0.12em] text-navy uppercase md:block"
            style={{ left: `${(hq.x / map.width) * 100}%`, top: `${(hq.y / map.height) * 100 + 4}%` }}
          >
            HQ · Dover
          </span>
          {entries.map((e, i) => {
            const p = pos(e.at);
            const on = i === active;
            const open = !e.leads.length;
            return (
              <button
                key={e.id}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={on}
                aria-label={`${e.name}${open ? ', Regional Lead role open' : ', Regional Lead in place'}`}
                className={`group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 ${LEFT.has(e.id) ? 'flex-row-reverse' : ''}`}
                style={{ left: `${(p.x / map.width) * 100}%`, top: `${(p.y / map.height) * 100}%` }}
              >
                <span className="relative grid size-6 place-items-center md:size-7">
                  {on && <span aria-hidden="true" className="spec-ping absolute inset-0 rounded-full bg-red/35" />}
                  <span
                    className={`relative rounded-full transition-all duration-300 ${on ? 'size-3.5 md:size-4' : 'size-2.5 md:size-3'} ${
                      open
                        ? `bg-paper ring-2 ${on ? 'ring-red' : 'ring-ink/45 group-hover:ring-red'}`
                        : on
                          ? 'bg-red ring-4 ring-red/20'
                          : 'bg-navy group-hover:bg-red'
                    }`}
                  />
                </span>
                <span
                  className={`hidden rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap transition md:block ${
                    on ? 'bg-ink text-white' : 'bg-white/80 text-ink ring-1 ring-ink/10 group-hover:bg-white'
                  }`}
                >
                  {SHORT[e.id]}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 px-1 text-xs text-ink-soft md:mt-4">
          <span className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-navy" /> Regional Lead in place ({filled})
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-paper ring-2 ring-ink/45" /> Lead role open ({entries.length - filled})
          </span>
          <span className="md:ml-auto">Pins mark each region, not its borders.</span>
        </div>
      </div>

      {/* Tabs */}
      <div role="tablist" aria-label="Regions" className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {entries.map((e, i) => (
          <button
            key={e.id}
            id={`${uid}-t-${e.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${uid}-p`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(ev) => {
              if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
              ev.preventDefault();
              const n = (active + (ev.key === 'ArrowRight' ? 1 : entries.length - 1)) % entries.length;
              setActive(n);
              document.getElementById(`${uid}-t-${entries[n].id}`)?.focus();
            }}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap transition ${
              i === active ? 'bg-ink text-white' : 'bg-white text-ink-soft ring-1 ring-ink/10 hover:text-ink'
            }`}
          >
            {e.code ? `${e.code} · ` : ''}
            {e.name.replace(' Region', '').replace('Americas, ', 'Americas ')}
          </button>
        ))}
      </div>

      {/* Region detail */}
      <div
        key={r.id}
        id={`${uid}-p`}
        role="tabpanel"
        aria-labelledby={`${uid}-t-${r.id}`}
        className="pick-in mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
      >
        <div className="rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/8 md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            {r.code && <span className="rounded-lg bg-ink px-2.5 py-1 text-xs font-bold tracking-[0.12em] text-white">{r.code}</span>}
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${r.leads.length ? 'bg-teal-soft text-teal' : 'bg-[#fdeee9] text-coral'}`}
            >
              {r.leads.length ? 'Regional Lead in place' : 'Regional Lead role open'}
            </span>
          </div>
          <h2 className="display-md mt-4">{r.name}</h2>
          {r.note && <p className="mt-3 text-ink-soft">{r.note}</p>}

          {r.leads.length ? (
            <ul className="mt-7 space-y-4">
              {r.leads.map((l) => (
                <li key={l.name} className="rounded-2xl bg-mist p-5">
                  <div className="flex items-center gap-4">
                    <PersonPhoto name={l.name} src={l.photo} className="size-16 shrink-0 rounded-2xl" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold tracking-[0.12em] text-red uppercase">{l.title}</p>
                      <h3 className="heading-lg mt-1">{l.name}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-[0.95rem] text-ink-soft">{l.bio[0]}</p>
                  {l.bio.length > 1 && (
                    <details className="group mt-3">
                      <summary className="cursor-pointer list-none text-sm font-bold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-red [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">Read more</span>
                        <span className="hidden group-open:inline">Show less</span>
                      </summary>
                      <div className="mt-3 space-y-3 text-[0.95rem] text-ink-soft">
                        {l.bio.slice(1).map((b) => (
                          <p key={b.slice(0, 20)}>{b}</p>
                        ))}
                        <a href={l.more} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold text-ink hover:text-red">
                          Full biography <ArrowUpRight className="size-3.5" />
                        </a>
                      </div>
                    </details>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-7 rounded-2xl border-2 border-dashed border-coral/40 bg-[#fdeee9]/50 p-6">
              <h3 className="heading-lg">This region is looking for a lead</h3>
              <p className="mt-2 text-ink-soft">
                A volunteer role of 5–10 hours a week: work with the CEO and national patient organizations to set the region’s priorities and run its
                programs.
              </p>
              <div className="mt-5">
                <Button href="/get-involved#volunteer">About the Regional Lead role</Button>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 content-start gap-5">
          {r.board.length > 0 && (
            <div className="rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/8">
              <h3 className="eyebrow text-navy">On the Board from this region</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {r.board.map((n) => (
                  <li key={n}>
                    <a href="/about/board" className="block rounded-full bg-mist px-3.5 py-1.5 text-sm font-semibold text-ink transition hover:bg-blush hover:text-red">
                      {n}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/8">
            <h3 className="eyebrow text-navy">Recent activity</h3>
            {r.activity.length ? (
              <ol className="mt-5 space-y-0">
                {r.activity.map((a, i) => (
                  <li key={a.title} className="relative grid grid-cols-[1rem_minmax(0,1fr)] gap-x-4 pb-5 last:pb-0">
                    <span aria-hidden="true" className="relative flex justify-center">
                      <span className="mt-1.5 size-2.5 rounded-full bg-red" />
                      {i < r.activity.length - 1 && <span className="absolute top-5 bottom-[-0.25rem] w-px bg-ink/12" />}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-ink-soft">
                        {a.date}
                        {a.place ? ` · ${a.place}` : ''}
                      </p>
                      {a.href ? (
                        <a href={a.href} className="mt-0.5 block font-semibold text-ink hover:text-red">
                          {a.title}
                        </a>
                      ) : (
                        <p className="mt-0.5 font-semibold text-ink">{a.title}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 text-ink-soft">
                No regional events are listed yet. If your organization is in this region, membership is the way to help shape its first programs.
              </p>
            )}
          </div>

          <div className="rounded-[1.75rem] bg-ink p-6 text-white">
            <h3 className="eyebrow text-coral">Connect in this region</h3>
            <ul className="mt-4 space-y-2">
              {r.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl bg-white/8 px-4 py-3 font-semibold ring-1 ring-white/10 transition hover:bg-white/15"
                  >
                    <span className="min-w-0 flex-1">{l.label}</span>
                    <ArrowUpRight className="size-4 shrink-0" />
                  </a>
                </li>
              ))}
              <li>
                <a href="#forum" className="flex items-center gap-3 rounded-2xl bg-white/8 px-4 py-3 font-semibold ring-1 ring-white/10 transition hover:bg-white/15">
                  <span className="min-w-0 flex-1">Regional Clinician Forum, for health care providers</span>
                </a>
              </li>
              <li>
                <a href="/get-involved#start" className="flex items-center gap-3 rounded-2xl bg-white/8 px-4 py-3 font-semibold ring-1 ring-white/10 transition hover:bg-white/15">
                  <span className="min-w-0 flex-1">Membership, for patient organizations</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
