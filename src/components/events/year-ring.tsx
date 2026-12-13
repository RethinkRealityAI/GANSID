'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/lib/hooks';
import type { YearEvent } from '@/content/pages/events';

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const HEX = { red: '#d7262e', coral: '#e06a50', teal: '#0089b6', navy: '#1a3c6e' } as const;

/** Day-of-year angle, 0° at the top, clockwise. */
const angleOf = (m: number, d: number) => ((m - 1 + (d - 1) / 30.5) / 12) * 360;
const polar = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: 200 + r * Math.cos(a), y: 200 + r * Math.sin(a) };
};

/**
 * The GANSID year on a dial: twelve months round a ring, each recurring event
 * a marker on its date. Pick a marker (or a chip below) to read about it; the
 * dial tours the events by itself until someone takes over.
 */
export function YearRing({ events }: { events: YearEvent[] }) {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const reduced = useReducedMotion();
  const e = events[active];
  const now = new Date();
  const today = angleOf(now.getMonth() + 1, now.getDate());

  useEffect(() => {
    if (touched || reduced) return;
    const t = setInterval(() => setActive((a) => (a + 1) % events.length), 5200);
    return () => clearInterval(t);
  }, [touched, reduced, events.length]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  const sweep = angleOf(e.month, e.day);
  const arc = (r: number, a0: number, a1: number) => {
    const p0 = polar(a0, r);
    const p1 = polar(a1, r);
    return `M ${p0.x} ${p0.y} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1.x} ${p1.y}`;
  };

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="relative mx-auto w-full max-w-[30rem]">
        <svg viewBox="0 0 400 400" className="w-full" role="img" aria-label="GANSID’s recurring events through the year">
          <defs>
            <radialGradient id="yr-core" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="150" fill="url(#yr-core)" />
          <circle cx="200" cy="200" r="168" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="22" />
          {/* progress from January to the active event */}
          <path
            d={arc(168, 0.01, Math.max(0.5, sweep))}
            fill="none"
            stroke={HEX[e.tone]}
            strokeOpacity="0.55"
            strokeWidth="22"
            strokeLinecap="round"
            style={{ transition: reduced ? 'none' : 'd .8s cubic-bezier(.16,1,.3,1), stroke .4s' }}
          />
          {MONTHS.map((m, i) => {
            const a = (i / 12) * 360;
            const tick0 = polar(a, 182);
            const tick1 = polar(a, 190);
            const lab = polar(a + 15, 205 - 7);
            return (
              <g key={i}>
                <line x1={tick0.x} y1={tick0.y} x2={tick1.x} y2={tick1.y} stroke="rgb(255 255 255 / 0.35)" strokeWidth="1.5" />
                <text x={lab.x} y={lab.y} fill="rgb(255 255 255 / 0.55)" fontSize="11" fontWeight="700" textAnchor="middle" dominantBaseline="middle">
                  {m}
                </text>
              </g>
            );
          })}
          {/* today */}
          {(() => {
            const p = polar(today, 168);
            return <circle cx={p.x} cy={p.y} r="3.5" fill="#fff" opacity="0.9"><title>Today</title></circle>;
          })()}
          {events.map((ev, i) => {
            const p = polar(angleOf(ev.month, ev.day), 168);
            const on = i === active;
            return (
              <g key={ev.id} onClick={() => pick(i)} className="cursor-pointer">
                {on && !reduced && (
                  <circle cx={p.x} cy={p.y} r="16" fill={HEX[ev.tone]} opacity="0.35">
                    <animate attributeName="r" values="12;22;12" dur="2.4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.45;0;0.45" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle cx={p.x} cy={p.y} r={on ? 11 : 8} fill={HEX[ev.tone]} stroke="#fff" strokeWidth={on ? 3 : 2} />
              </g>
            );
          })}
        </svg>
        {/* centre read-out */}
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div key={e.id} className="pick-in max-w-[11rem]">
            <p className="text-xs font-bold tracking-[0.14em] text-white/55 uppercase">{FULL[e.month - 1]}</p>
            <p className="mt-1 text-5xl leading-none font-bold [font-family:var(--font-display)]" style={{ color: HEX[e.tone] }}>
              {e.id === 'ash' ? 'Dec' : e.id === 'congress' ? '23–25' : e.day}
            </p>
            <p className="mt-2 text-sm font-semibold text-white/85">{e.name}</p>
          </div>
        </div>
      </div>

      <div>
        <div role="tablist" aria-label="Events in the year" className="flex flex-wrap gap-2">
          {events.map((ev, i) => (
            <button
              key={ev.id}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => pick(i)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
                i === active ? 'bg-white text-ink' : 'bg-white/8 text-white ring-1 ring-white/15 hover:bg-white/15'
              }`}
            >
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: HEX[ev.tone] }} />
              {ev.when}
            </button>
          ))}
        </div>
        <article key={e.id} role="tabpanel" className="glass-dark pick-in mt-6 rounded-[2rem] p-6 md:p-8">
          <p className="text-xs font-bold tracking-[0.14em] uppercase" style={{ color: HEX[e.tone] === '#1a3c6e' ? '#8fb3e6' : HEX[e.tone] }}>
            {e.kind}
          </p>
          <h3 className="display-md mt-2">{e.name}</h3>
          <p className="mt-4 text-white/75">{e.body}</p>
          {e.ask && (
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {e.ask.map((a) => (
                <li key={a.title} className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
                  <p className="font-bold">{a.title}</p>
                  <p className="mt-1 text-sm text-white/70">{a.body}</p>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            {e.links.map((l) => (
              <a key={l.label} href={l.href} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink hover:bg-blush">
                {l.label} <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
