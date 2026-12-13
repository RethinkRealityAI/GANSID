'use client';

import { useState } from 'react';
import { HubIconGlyph, TONE } from '@/components/page/blocks';
import { audienceLabel, pillarMeta, type Audience, type PillarId, type Program } from '@/content/pages/programs';

const FILTERS: (Audience | 'any')[] = ['any', 'hcp', 'org'];
const PILLARS: PillarId[] = ['advocacy', 'capacity', 'education', 'research'];

/**
 * Every program on one board: four pillar columns, filtered by who it is for.
 * Programs that don't fit the filter fade back rather than disappear, so the
 * shape of the whole offer stays visible. Tapping a card opens its detail.
 */
export function ProgramMap({ programs }: { programs: Program[] }) {
  const [filter, setFilter] = useState<Audience | 'any'>('any');
  const [open, setOpen] = useState<string | null>(null);
  const fits = (p: Program) => filter === 'any' || p.audience === filter || p.audience === 'all';
  const count = programs.filter(fits).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Show programs for" className="inline-flex flex-wrap gap-1 rounded-full bg-white p-1.5 ring-1 ring-ink/8">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${filter === f ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink'}`}
            >
              {f === 'any' ? 'All programs' : `For ${audienceLabel[f].toLowerCase()}`}
            </button>
          ))}
        </div>
        <p role="status" className="text-sm text-ink-soft">
          {count} of {programs.length} programs
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {PILLARS.map((pid) => {
          const m = pillarMeta[pid];
          const t = TONE[m.tone];
          return (
            <section key={pid} aria-labelledby={`pm-${pid}`} className="relative isolate">
              <span aria-hidden="true" className={`absolute -top-6 left-1/4 -z-10 size-40 rounded-full blur-3xl ${t.blob}`} />
              <div className="glass h-full rounded-[1.75rem] p-4">
                <header className="flex items-center gap-3 px-2 pt-2 pb-4">
                  <span className={`grid size-11 place-items-center rounded-2xl ${t.solid} text-white`}>
                    <HubIconGlyph name={m.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 id={`pm-${pid}`} className="font-bold leading-tight">
                      {m.name}
                    </h3>
                    <p className="text-xs text-ink-soft">{m.line}</p>
                  </div>
                </header>
                <ul className="space-y-2">
                  {programs
                    .filter((p) => p.pillar === pid)
                    .map((p) => {
                      const on = fits(p);
                      const isOpen = open === p.name;
                      return (
                        <li key={p.name} className={`transition-opacity duration-300 ${on ? '' : 'opacity-35'}`}>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpen(isOpen ? null : p.name)}
                            className={`w-full rounded-2xl bg-white/80 px-4 py-3 text-left ring-1 transition hover:bg-white ${isOpen ? t.ring + ' ring-2' : 'ring-ink/5'}`}
                          >
                            <span className="flex items-start justify-between gap-3">
                              <span className="font-semibold">{p.name}</span>
                              <span aria-hidden="true" className={`mt-0.5 text-lg leading-none transition-transform ${isOpen ? 'rotate-45' : ''} ${t.text}`}>
                                +
                              </span>
                            </span>
                            <span className="mt-1 flex flex-wrap gap-1.5">
                              <span className="rounded-full bg-ink/5 px-2 py-0.5 text-[11px] font-bold text-ink-soft">{audienceLabel[p.audience]}</span>
                              {p.status && <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${t.soft}`}>{p.status}</span>}
                            </span>
                          </button>
                          {isOpen && (
                            <div className="pick-in px-4 pt-3 pb-2 text-sm text-ink-soft">
                              <p>{p.body}</p>
                              <a href={p.href} className={`mt-2 inline-flex font-bold ${t.text}`}>
                                Learn more <span aria-hidden="true">&nbsp;→</span>
                              </a>
                            </div>
                          )}
                        </li>
                      );
                    })}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
