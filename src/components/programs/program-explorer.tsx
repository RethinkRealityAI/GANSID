'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { TONE, type ToneName } from '@/components/page/blocks';
import { Button } from '@/components/ui/button';
import type { PillarProgram } from '@/content/pages/program-pillars';
import { audienceLabel } from '@/content/pages/programs';
import { AudienceBadge, BlockView } from './pillar-blocks';

const AUD_DOT = { hcp: 'bg-teal', org: 'bg-coral', all: 'bg-navy' } as const;
const NUM_ON: Record<ToneName, string> = { red: 'lg:text-red', coral: 'lg:text-coral', teal: 'lg:text-teal', navy: 'lg:text-navy' };

/**
 * Master-detail view of a pillar's programs. Every program's full content is
 * in the static HTML (inactive panels are hidden), so nothing depends on JS
 * to be indexed. Desktop: a sticky list of program cards on the left; the
 * chosen card expands and its detail opens beside it. Phones: the cards
 * become a sticky, swipeable row above the detail.
 *
 * Deep links (#program-id) open that program, and choosing a program updates
 * the hash so the view can be shared.
 */
export function ProgramExplorer({ programs, tone }: { programs: PillarProgram[]; tone: ToneName }) {
  const [active, setActive] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = TONE[tone];

  const scrollToTop = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    // Only scroll when the start of the detail is out of view.
    if (top < 0 || top > window.innerHeight * 0.6) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const select = useCallback(
    (i: number, opts: { scroll?: boolean; focus?: boolean } = {}) => {
      setActive(i);
      setAnimKey((k) => k + 1);
      history.replaceState(null, '', `#${programs[i].id}`);
      if (opts.focus) tabRefs.current[i]?.focus();
      // Keep the chosen chip in view in the phone row.
      tabRefs.current[i]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      if (opts.scroll) scrollToTop();
    },
    [programs, scrollToTop],
  );

  // Open the program named in the URL hash, on load and when it changes.
  useEffect(() => {
    const fromHash = (scroll: boolean) => {
      const id = decodeURIComponent(location.hash.slice(1));
      const i = programs.findIndex((p) => p.id === id);
      if (i < 0) return;
      setActive(i);
      if (scroll) requestAnimationFrame(() => rootRef.current?.scrollIntoView({ block: 'start' }));
    };
    fromHash(true);
    const onHash = () => fromHash(true);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [programs]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = programs.length;
    const map: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in map) {
      e.preventDefault();
      select((i + map[e.key] + n) % n, { focus: true });
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      select(e.key === 'Home' ? 0 : n - 1, { focus: true });
    }
  };

  return (
    <div ref={rootRef} className="scroll-mt-[calc(var(--header-h)+1rem)] lg:grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start lg:gap-10" data-no-reveal>
      {/* Program cards */}
      <div className="sticky top-[calc(max(0.75rem,env(safe-area-inset-top))+4.25rem)] z-20 -mx-5 px-5 py-2 lg:top-[calc(var(--header-h)+1.5rem)] lg:mx-0 lg:px-0 lg:py-0">
        <div className="max-lg:glass max-lg:rounded-2xl max-lg:p-1.5">
          <div
            role="tablist"
            aria-label="Programs"
            className="no-scrollbar flex snap-x gap-1.5 overflow-x-auto lg:flex-col lg:gap-2 lg:overflow-visible"
          >
            {programs.map((p, i) => {
              const on = i === active;
              return (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${p.id}-tab`}
                  aria-selected={on}
                  aria-controls={`${p.id}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i, { scroll: true })}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`group relative shrink-0 snap-start text-left transition-[background-color,box-shadow,color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    on
                      ? 'rounded-xl bg-ink px-3.5 py-2 text-white lg:rounded-2xl lg:bg-white lg:px-5 lg:py-4 lg:text-ink lg:shadow-[0_18px_44px_-24px_rgb(27_20_22/0.45)] lg:ring-1 lg:ring-ink/8'
                      : 'rounded-xl px-3.5 py-2 text-ink-soft hover:bg-white/70 hover:text-ink lg:rounded-2xl lg:px-5 lg:py-3.5'
                  }`}
                >
                  {/* Accent rail on the open card */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-4 bottom-4 left-0 hidden w-1 rounded-full transition-opacity duration-300 lg:block ${t.solid} ${on ? 'opacity-100' : 'opacity-0'}`}
                  />
                  <span className="flex items-center gap-2.5 whitespace-nowrap lg:whitespace-normal">
                    <span className={`text-xs font-bold tabular-nums ${on ? `text-white/60 ${NUM_ON[tone]}` : 'text-ink-soft/70'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-bold lg:text-[1.05rem] lg:leading-snug">{p.name}</span>
                  </span>
                  {/* Desktop only: the open card expands to show who it is for and a one-line summary */}
                  <span
                    className={`hidden overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] lg:grid ${
                      on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <span className="min-h-0">
                      <span className="mt-2 flex items-center gap-2 pl-[1.6rem] text-xs font-bold text-ink-soft">
                        <span aria-hidden="true" className={`size-1.5 rounded-full ${AUD_DOT[p.audience]}`} />
                        For {audienceLabel[p.audience].toLowerCase()}
                        {p.status && <span className="rounded-full bg-ink px-2 py-0.5 text-[0.65rem] text-white">{p.status}</span>}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail */}
      <div className="mt-6 min-w-0 lg:mt-0">
        {programs.map((p, i) => {
          const on = i === active;
          const next = programs[(i + 1) % programs.length];
          return (
            <section
              key={p.id}
              id={`${p.id}-panel`}
              role="tabpanel"
              aria-labelledby={`${p.id}-h`}
              hidden={!on}
              tabIndex={0}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/40"
            >
              {/* Anchor for links into this program */}
              <span id={p.id} className="block scroll-mt-[calc(var(--header-h)+5rem)]" />
              <div key={on ? animKey : undefined} className={`md:rounded-[1.75rem] md:bg-white md:p-10 md:ring-1 md:ring-ink/8 ${on ? 'pick-in' : ''}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`text-sm font-bold tabular-nums ${t.text}`}>{String(i + 1).padStart(2, '0')}</span>
                  <AudienceBadge a={p.audience} />
                  {p.status && <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">{p.status}</span>}
                </div>
                <h3 id={`${p.id}-h`} className="display-md mt-4">
                  {p.name}
                </h3>
                <p className="lede mt-4 max-w-3xl text-ink-soft">{p.summary}</p>
                {p.blocks.length > 0 && (
                  <div className="mt-8 space-y-6">
                    {p.blocks.map((b, bi) => (
                      <BlockView key={bi} b={b} tone={tone} />
                    ))}
                  </div>
                )}
                {p.links && p.links.length > 0 && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {p.links.map((l) => (
                      <Button key={l.label} href={l.href} variant={l.primary ? 'primary' : 'ghost'}>
                        {l.label}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
              {programs.length > 1 && (
                <button
                  type="button"
                  onClick={() => select((i + 1) % programs.length, { scroll: true })}
                  className="group mt-4 flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left ring-1 ring-ink/8 transition hover:bg-white"
                >
                  <span>
                    <span className="block text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">Next program</span>
                    <span className="mt-1 block font-bold text-ink group-hover:text-red">{next.name}</span>
                  </span>
                  <span aria-hidden="true" className="text-xl text-ink-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:text-red">
                    →
                  </span>
                </button>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
