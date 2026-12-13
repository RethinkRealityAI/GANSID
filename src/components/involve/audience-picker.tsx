'use client';

import { useId, useState } from 'react';
import { HubIconGlyph, TONE } from '@/components/page/blocks';
import { ArrowRight } from '@/components/ui/icons';
import type { Audience } from '@/content/pages/involve';

/**
 * "I am a…" switcher: one tab per audience, and the routes that fit it as
 * glass cards. Tabs follow the WAI-ARIA tabs pattern (arrow keys move).
 */
export function AudiencePicker({ audiences }: { audiences: Audience[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const a = audiences[active];
  const t = TONE[a.tone];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (active + (e.key === 'ArrowRight' ? 1 : -1) + audiences.length) % audiences.length;
    setActive(n);
    document.getElementById(`${base}-tab-${n}`)?.focus();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-2xl font-semibold text-ink-soft md:text-3xl">I’m a</span>
        <div role="tablist" aria-label="Who are you?" onKeyDown={onKey} className="flex flex-wrap gap-2">
          {audiences.map((x, i) => (
            <button
              key={x.id}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2.5 text-base font-bold transition md:text-lg ${
                i === active ? `${TONE[x.tone].solid} text-white shadow-lg` : 'bg-white text-ink ring-1 ring-ink/10 hover:ring-ink/30'
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${active}`}
        key={a.id}
        className="relative isolate mt-10"
      >
        <span aria-hidden="true" className={`absolute -top-10 left-1/4 -z-10 size-72 rounded-full blur-3xl ${t.blob}`} />
        <span aria-hidden="true" className="absolute right-0 -bottom-10 -z-10 size-72 rounded-full bg-teal/15 blur-3xl" />
        <p className="max-w-2xl text-lg text-ink-soft">{a.who}</p>
        <ul className={`mt-8 grid gap-5 ${a.paths.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
          {a.paths.map((p, i) => (
            <li key={p.title} className="pick-in" style={{ animationDelay: `${i * 80}ms` }}>
              <a href={p.href} className="glass sheen group flex h-full flex-col rounded-[1.75rem] p-6 md:p-7">
                <span className={`grid size-12 place-items-center rounded-2xl ${t.soft}`}>
                  <HubIconGlyph name={p.icon} className="size-6" />
                </span>
                <h3 className="heading-lg mt-6">{p.title}</h3>
                <p className="mt-2 flex-1 text-ink-soft">{p.body}</p>
                <span className={`mt-6 inline-flex items-center gap-2 font-bold ${t.text}`}>
                  {p.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
