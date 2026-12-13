'use client';

import { useRef, useState } from 'react';
import { Checklist } from '@/components/page/blocks';

type Section = { id: string; label: string; items: string[]; assets?: string[] };

/** The posting's three long lists as tabs, so the role reads in one screen. */
export function RoleDetail({ sections }: { sections: Section[] }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = sections[i];

  const go = (n: number) => {
    const k = (n + sections.length) % sections.length;
    setI(k);
    tabs.current[k]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="About the role"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(i + 1);
          if (e.key === 'ArrowLeft') go(i - 1);
        }}
      >
        {sections.map((x, n) => (
          <button
            key={x.id}
            ref={(el) => {
              tabs.current[n] = el;
            }}
            type="button"
            role="tab"
            id={`role-${x.id}-tab`}
            aria-selected={n === i}
            aria-controls="role-panel"
            tabIndex={n === i ? 0 : -1}
            onClick={() => setI(n)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap transition ${
              n === i ? 'bg-ink text-white' : 'bg-white text-ink-soft ring-1 ring-ink/10 hover:text-ink'
            }`}
          >
            {x.label}
            <span className={`ml-2 tabular-nums ${n === i ? 'text-white/55' : 'text-ink-soft/60'}`}>{x.items.length + (x.assets?.length ?? 0)}</span>
          </button>
        ))}
      </div>
      <div id="role-panel" role="tabpanel" aria-labelledby={`role-${s.id}-tab`} tabIndex={0} className="mt-6 rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/8 md:p-8">
        <div key={s.id} className="pick-in">
          <Checklist items={s.items} tone="coral" />
          {s.assets && (
            <div className="mt-8 border-t border-ink/8 pt-6">
              <p className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">A plus</p>
              <div className="mt-4">
                <Checklist items={s.assets} tone="teal" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
