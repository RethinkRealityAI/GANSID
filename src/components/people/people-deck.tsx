'use client';

import { useRef, useState } from 'react';
import { PersonPhoto } from '@/components/page/person-photo';
import type { Person } from '@/content/pages/people';

/**
 * Portrait cards with an optional group filter (e.g. board regions). Each card
 * opens the person's bio in a native dialog, which handles focus, Escape and
 * the backdrop for us.
 */
export function PeopleDeck({ people, groupLabel = 'Region', dark = false }: { people: Person[]; groupLabel?: string; dark?: boolean }) {
  const groups = [...new Set(people.map((p) => p.group).filter(Boolean))] as string[];
  const [group, setGroup] = useState<string | null>(null);
  const [open, setOpen] = useState<Person | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  const show = (p: Person) => {
    setOpen(p);
    requestAnimationFrame(() => dlg.current?.showModal());
  };

  return (
    <div>
      {groups.length > 1 && (
        <div role="group" aria-label={`Filter by ${groupLabel.toLowerCase()}`} className="mb-8 flex flex-wrap gap-2">
          {[null, ...groups].map((g) => (
            <button
              key={g ?? 'all'}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                group === g
                  ? dark
                    ? 'bg-white text-ink'
                    : 'bg-ink text-white'
                  : dark
                    ? 'bg-white/8 text-white ring-1 ring-white/15 hover:bg-white/15'
                    : 'bg-white text-ink ring-1 ring-ink/10 hover:ring-ink/30'
              }`}
            >
              {g ?? 'Everyone'}
              {g && <span className="ml-1.5 opacity-60">{people.filter((p) => p.group === g).length}</span>}
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {people.map((p) => {
          const on = !group || p.group === group;
          return (
            <li key={p.name} className={`transition duration-500 ${on ? '' : 'pointer-events-none scale-95 opacity-25 grayscale'}`}>
              <button
                type="button"
                onClick={() => show(p)}
                tabIndex={on ? 0 : -1}
                className="group relative isolate block aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] text-left text-white shadow-[0_30px_60px_-35px_rgb(26_60_110/0.7)]"
              >
                <PersonPhoto name={p.name} src={p.photo} className="absolute inset-0 -z-20 size-full transition-transform duration-700 group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <span className="absolute inset-x-2 bottom-2 rounded-2xl p-3 [backdrop-filter:blur(10px)] bg-ink/25 ring-1 ring-white/15">
                  <span className="block leading-tight font-bold">{p.name}</span>
                  <span className="mt-0.5 block text-xs text-white/75">{p.group ?? p.role}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-white/20 text-lg opacity-0 backdrop-blur transition group-hover:opacity-100"
                >
                  +
                </span>
                <span className="sr-only">Read bio</span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dlg}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dlg.current && dlg.current?.close()}
        className="m-auto w-[min(44rem,calc(100vw-2rem))] rounded-[2rem] bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
        aria-labelledby="pd-name"
      >
        {open && (
          <div className="grid grid-cols-1 max-h-[85svh] overflow-y-auto sm:grid-cols-[14rem_1fr]">
            <PersonPhoto name={open.name} src={open.photo} className="aspect-[4/3] w-full sm:aspect-auto sm:h-full" />
            <div className="p-6 md:p-8">
              <p className="eyebrow text-red">{open.group ?? open.role}</p>
              <h3 id="pd-name" className="heading-xl mt-2">
                {open.name}
              </h3>
              {open.group && <p className="text-sm text-ink-soft">{open.role}</p>}
              <div className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-ink-soft">
                {open.bio.map((b, i) => (
                  <p key={i}>{b}</p>
                ))}
              </div>
              <button
                type="button"
                onClick={() => dlg.current?.close()}
                className="mt-8 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white hover:bg-ink-2"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
