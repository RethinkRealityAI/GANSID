'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

type Plan = {
  id: 'member' | 'affiliate';
  tab: string;
  eyebrow: string;
  who: string;
  badge?: string;
  note?: string;
  benefits: string[];
  cta: { label: string; href: string };
};

type Cell = string | boolean;

function Mark({ v, on }: { v: Cell; on: boolean }) {
  if (typeof v === 'string') return <span className="text-sm font-semibold">{v}</span>;
  return v ? (
    <span className={`inline-grid size-7 place-items-center rounded-full text-white transition-colors ${on ? 'bg-teal' : 'bg-teal/45'}`}>
      <svg viewBox="0 0 12 12" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path d="m2.5 6.2 2.3 2.3 4.7-5" />
      </svg>
      <span className="sr-only">Yes</span>
    </span>
  ) : (
    <span className="inline-grid size-7 place-items-center rounded-full bg-ink/8 text-ink-soft">
      <span aria-hidden="true">–</span>
      <span className="sr-only">No</span>
    </span>
  );
}

/**
 * Membership vs affiliation as one switchable panel instead of two long
 * cards side by side. The table below stays as the at-a-glance comparison,
 * with the chosen column lit.
 */
export function JoinCompare({ plans, compare }: { plans: [Plan, Plan]; compare: [string, Cell, Cell][] }) {
  const [i, setI] = useState(0);
  const [k, setK] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = plans[i];
  const red = p.id === 'member';

  // #affiliate opens the affiliate tab; #membership (or anything else) leaves membership open.
  useEffect(() => {
    const sync = () => {
      if (location.hash === '#affiliate') setI(1);
      else if (location.hash === '#membership') setI(0);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const pick = (n: number, focus = false) => {
    setI(n);
    setK((x) => x + 1);
    if (focus) tabs.current[n]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Ways to join"
        className="glass relative inline-grid grid-cols-2 rounded-full p-1.5"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            pick(i === 0 ? 1 : 0, true);
          }
        }}
      >
        <span
          aria-hidden="true"
          className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full shadow-[0_10px_24px_-12px_rgb(27_20_22/0.6)] transition-[translate,background-color] duration-500 ease-[var(--ease-out-expo)] ${
            red ? 'translate-x-0 bg-red' : 'translate-x-full bg-navy'
          }`}
        />
        {plans.map((pl, n) => (
          <button
            key={pl.id}
            ref={(el) => {
              tabs.current[n] = el;
            }}
            type="button"
            role="tab"
            id={`join-${pl.id}-tab`}
            aria-selected={n === i}
            aria-controls="join-panel"
            tabIndex={n === i ? 0 : -1}
            onClick={() => pick(n)}
            className={`relative z-10 rounded-full px-5 py-2.5 text-sm font-bold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:px-7 ${
              n === i ? 'text-white' : 'text-ink-soft hover:text-ink'
            }`}
          >
            {pl.tab}
          </button>
        ))}
      </div>

      <div
        id="join-panel"
        role="tabpanel"
        aria-labelledby={`join-${p.id}-tab`}
        className="mt-6 overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink/6"
      >
        <div key={k} className="pick-in grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className={`relative isolate overflow-hidden p-7 text-white md:p-10 ${red ? 'bg-red' : 'bg-navy'}`}>
            <span
              aria-hidden="true"
              className="absolute -right-16 -bottom-20 -z-10 size-72 rounded-full bg-white/10 blur-2xl"
            />
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-bold tracking-[0.14em] text-white/75 uppercase">{p.eyebrow}</p>
              {p.badge && <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-red">{p.badge}</span>}
            </div>
            <h3 className="display-md mt-4">For {p.who.toLowerCase()}</h3>
            {p.note && <p className="mt-4 text-white/80">{p.note}</p>}
            <div className="mt-8">
              <Button href={p.cta.href} variant="light">
                {p.cta.label}
              </Button>
            </div>
          </div>
          <div className="p-7 md:p-10">
            <p className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">What you get</p>
            <ol className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {p.benefits.map((b, n) => (
                <li key={b} className="flex gap-3 border-t border-ink/8 pt-4">
                  <span className={`text-xs font-bold tabular-nums ${red ? 'text-red' : 'text-navy'}`}>{String(n + 1).padStart(2, '0')}</span>
                  <span className="text-[0.95rem] text-ink">{b}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-[1.75rem] bg-white ring-1 ring-ink/6">
        <table className="w-full text-left">
          <caption className="sr-only">Membership and affiliation compared</caption>
          <thead>
            <tr className="border-b border-line text-sm">
              <th scope="col" className="px-4 py-4 font-semibold text-ink-soft md:px-6">
                At a glance
              </th>
              {plans.map((pl, n) => (
                <th
                  key={pl.id}
                  scope="col"
                  className={`w-[28%] px-3 py-4 font-bold transition-colors md:w-1/4 md:px-6 ${n === i ? (n === 0 ? 'bg-blush text-red' : 'bg-[#e8edf5] text-navy') : 'text-ink-soft'} ${
                    n === 1 ? 'rounded-tr-[1.75rem]' : ''
                  }`}
                >
                  {n === 0 ? 'Member' : 'Affiliate'}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compare.map(([label, m, a], r) => (
              <tr key={label} className="border-b border-line last:border-0">
                <th scope="row" className="px-4 py-4 text-sm font-semibold md:px-6 md:text-base">
                  {label}
                </th>
                {[m, a].map((v, n) => (
                  <td
                    key={n}
                    className={`px-3 py-4 align-middle transition-colors md:px-6 ${n === i ? (n === 0 ? 'bg-blush/60' : 'bg-[#e8edf5]/60') : ''} ${
                      r === compare.length - 1 && n === 1 ? 'rounded-br-[1.75rem]' : ''
                    }`}
                  >
                    <Mark v={v} on={n === i} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
