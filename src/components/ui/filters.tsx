'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Search box: glass, with a clear button. Esc clears; "/" jumps to it from anywhere on the page. */
export function SearchField({
  value,
  onChange,
  placeholder,
  label,
  light = false,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  label: string;
  light?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(t.tagName) && !t.isContentEditable) {
        e.preventDefault();
        ref.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <label className={`group relative flex h-14 items-center gap-3 rounded-full pr-2 pl-5 transition-shadow focus-within:shadow-[0_0_0_3px_rgb(215_38_46/0.25)] ${light ? 'glass-dark text-white' : 'glass bg-white/70'}`}>
      <span className="sr-only">{label}</span>
      <svg viewBox="0 0 20 20" className={`size-5 shrink-0 ${light ? 'text-white/60' : 'text-ink-soft'}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="9" cy="9" r="5.5" />
        <path d="m13.2 13.2 3.6 3.6" />
      </svg>
      <input
        ref={ref}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && value) {
            e.preventDefault();
            onChange('');
          }
        }}
        placeholder={placeholder}
        className={`h-full min-w-0 flex-1 bg-transparent text-base outline-none [&::-webkit-search-cancel-button]:hidden ${light ? 'placeholder:text-white/45' : 'placeholder:text-ink-soft/70'}`}
      />
      {value ? (
        <button
          type="button"
          onClick={() => {
            onChange('');
            ref.current?.focus();
          }}
          className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${light ? 'bg-white/12 hover:bg-white/20' : 'bg-ink/6 hover:bg-ink/12'}`}
          aria-label="Clear search"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="m4 4 8 8M12 4l-8 8" />
          </svg>
        </button>
      ) : (
        <kbd className={`mr-2 hidden rounded-md px-2 py-0.5 text-xs font-bold md:block ${light ? 'bg-white/10 text-white/55' : 'bg-ink/6 text-ink-soft'}`} aria-hidden="true">
          /
        </kbd>
      )}
    </label>
  );
}

/** A toggle pill for filter rows. */
export function FilterChip({
  on,
  onClick,
  children,
  count,
  light = false,
}: {
  on: boolean;
  onClick: () => void;
  children: ReactNode;
  count?: number;
  light?: boolean;
}) {
  const off = light ? 'bg-white/8 text-white/80 ring-1 ring-white/15 hover:bg-white/14 hover:text-white' : 'bg-white text-ink-soft ring-1 ring-ink/10 hover:text-ink hover:ring-ink/25';
  const active = light ? 'bg-white text-ink' : 'bg-ink text-white';
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-bold whitespace-nowrap transition-[background-color,color,box-shadow] duration-300 ${on ? active : off} ${
        count === 0 && !on ? 'opacity-45' : ''
      }`}
    >
      {children}
      {count !== undefined && <span className={`tabular-nums ${on ? (light ? 'text-ink/50' : 'text-white/55') : 'opacity-60'}`}>{count}</span>}
    </button>
  );
}

/**
 * Filter state that lives in the URL (?type=roundtable&year=2025&q=abuja),
 * so a filtered view can be shared or bookmarked. Reads once on load, then
 * rewrites the query with replaceState as the visitor changes filters.
 */
export function useUrlFilters<T extends Record<string, string>>(defaults: T) {
  const [state, setState] = useState<T>(defaults);
  const ready = useRef(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const next = { ...defaults };
    for (const k of Object.keys(defaults)) {
      const v = q.get(k);
      if (v !== null) (next as Record<string, string>)[k] = v;
    }
    setState(next);
    ready.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    const q = new URLSearchParams(window.location.search);
    for (const [k, v] of Object.entries(state)) {
      if (v && v !== defaults[k]) q.set(k, v);
      else q.delete(k);
    }
    const s = q.toString();
    history.replaceState(history.state, '', `${window.location.pathname}${s ? `?${s}` : ''}${window.location.hash}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const set = (k: keyof T, v: string) => setState((s) => ({ ...s, [k]: v }));
  const reset = () => setState(defaults);
  return [state, set, reset] as const;
}

/** Lower-cased, accent-free text for matching "Sao Tome" to "São Tomé". */
export const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/** Every word of the query must appear somewhere in the haystack. */
export const matches = (query: string, ...fields: (string | undefined)[]) => {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = fold(fields.filter(Boolean).join(' '));
  return words.every((w) => hay.includes(w));
};
