'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { SpecimenNote, SpecimenSlot } from '@/content/specimen-notes';

/** Where each slot sits around the lens, and which way its card opens. */
const SLOT: Record<SpecimenSlot, { pos: string; right: boolean }> = {
  tl: { pos: 'left-0 top-[6%]', right: false },
  tr: { pos: 'right-0 top-[8%]', right: true },
  l: { pos: 'left-0 top-[44%]', right: false },
  r: { pos: 'right-0 top-[40%]', right: true },
  bl: { pos: 'left-[2%] bottom-[18%]', right: false },
  br: { pos: 'right-0 bottom-[20%]', right: true },
};

/**
 * Floating glass labels around the 3D specimen. Each names something in the
 * scene; tapping one opens a short note. One open at a time; Escape or a tap
 * elsewhere closes it.
 */
export function SpecimenNotes({
  notes,
  dark,
  keyFor,
  onOpen,
}: {
  notes: SpecimenNote[];
  dark: boolean;
  /** Changes when the disorder or state changes, so labels re-enter. */
  keyFor: string;
  onOpen: () => void;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => setOpen(null), [keyFor]);
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener('keydown', key);
    window.addEventListener('pointerdown', away);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('pointerdown', away);
    };
  }, [open]);

  return (
    <div ref={root} key={keyFor} className="pointer-events-none absolute inset-0 z-10">
      {notes.map((n, i) => {
        const s = SLOT[n.at];
        const on = open === i;
        return (
          <div
            key={n.label}
            className={`pick-in absolute ${s.pos} ${on ? 'z-20' : ''} flex flex-col ${s.right ? 'items-end' : 'items-start'}`}
            style={{ animationDelay: `${150 + i * 140}ms` }}
          >
            <div className="spec-float pointer-events-auto" style={{ ['--fd' as string]: `${i * -1.7}s` }}>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${id}-${i}`}
                onClick={() => {
                  onOpen();
                  setOpen(on ? null : i);
                }}
                className={`group flex items-center gap-2 rounded-full py-1.5 text-xs font-bold tracking-wide shadow-[0_12px_30px_-12px_rgb(10_10_20/0.55)] ring-1 backdrop-blur-xl transition sm:text-[0.8rem] ${
                  dark
                    ? `bg-white/12 text-white ring-white/25 hover:bg-white/20 ${on ? 'bg-white/25' : ''}`
                    : `bg-white/70 text-ink ring-white hover:bg-white ${on ? 'bg-white' : ''}`
                } ${s.right ? 'flex-row-reverse pr-2 pl-3.5' : 'pr-3.5 pl-2'}`}
              >
                <span aria-hidden="true" className="relative grid size-4 place-items-center">
                  <span className={`spec-ping absolute inset-0 rounded-full ${dark ? 'bg-white/60' : 'bg-red/50'}`} />
                  <span className={`relative size-2 rounded-full ${on ? 'bg-white ring-2 ring-red' : dark ? 'bg-white' : 'bg-red'}`} />
                </span>
                {n.label}
                <span aria-hidden="true" className={`text-[0.9em] opacity-60 transition ${on ? 'rotate-45' : ''}`}>
                  +
                </span>
              </button>
            </div>
            <div
              id={`${id}-${i}`}
              role="region"
              aria-label={n.label}
              hidden={!on}
              className={`pick-in pointer-events-auto mt-2 w-[min(15rem,62vw)] rounded-2xl p-3.5 text-[0.82rem] leading-snug shadow-[0_24px_50px_-20px_rgb(10_10_20/0.6)] ring-1 backdrop-blur-xl ${
                dark ? 'bg-ink/70 text-white/90 ring-white/20' : 'bg-white/85 text-ink-soft ring-white'
              }`}
            >
              <p className={`mb-1 font-bold ${dark ? 'text-white' : 'text-ink'}`}>{n.label}</p>
              {n.body}
            </div>
          </div>
        );
      })}
    </div>
  );
}
