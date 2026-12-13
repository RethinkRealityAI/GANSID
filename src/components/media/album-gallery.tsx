'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FilterChip } from '@/components/ui/filters';
import { CloseButton, Sheet } from '@/components/ui/sheet';
import type { Album, Photo } from '@/lib/cms/types';

const fileName = (album: Album, i: number, url: string) => `gansid-${album.slug}-${String(i + 1).padStart(2, '0')}.${url.split('.').pop()?.split('?')[0] ?? 'jpg'}`;

function Arrow({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 16 16" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === 'left' ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5'} />
    </svg>
  );
}

/**
 * The album's photos as a masonry wall; a photo opens full screen with
 * arrows, swipe, keyboard, a filmstrip, download and a shareable link
 * (#photo-3). Albums split into sets (Congress days, halls) get chips.
 */
export function AlbumGallery({ album }: { album: Album }) {
  const [set, setSet] = useState('');
  const [open, setOpen] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const sets = (album.sets ?? []).filter((s) => album.photos.some((p) => p.set === s.id));
  const photos = useMemo(() => album.photos.filter((p) => !set || p.set === set), [album.photos, set]);
  const current: Photo | undefined = open === null ? undefined : photos[open];

  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  // Deep link: #photo-3 opens the third photo.
  useEffect(() => {
    const m = /^#photo-(\d+)$/.exec(window.location.hash);
    if (m) {
      const i = Number(m[1]) - 1;
      if (i >= 0 && i < album.photos.length) setOpen(i);
    }
  }, [album.photos.length]);

  useEffect(() => {
    const base = `${window.location.pathname}${window.location.search}`;
    history.replaceState(history.state, '', open === null ? base : `${base}#photo-${open + 1}`);
    if (open !== null) strip.current?.querySelector<HTMLElement>(`[data-i="${open}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [open]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: album.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* dismissed */
    }
  };

  if (album.photos.length === 0) return null;

  return (
    <div>
      {sets.length > 1 && (
        <div className="no-scrollbar -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Show photos from">
          <FilterChip on={!set} onClick={() => setSet('')} count={album.photos.length}>
            All
          </FilterChip>
          {sets.map((s) => (
            <FilterChip key={s.id} on={set === s.id} onClick={() => setSet(set === s.id ? '' : s.id)} count={album.photos.filter((p) => p.set === s.id).length}>
              {s.label}
            </FilterChip>
          ))}
        </div>
      )}

      <ul key={set} className="columns-1 gap-3 sm:columns-2 lg:columns-3 [&>li]:mb-3">
        {photos.map((ph, i) => (
          <li key={ph.url} className="pick-in break-inside-avoid" style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ph.url}
                alt={ph.alt}
                width={ph.width}
                height={ph.height}
                loading={i < 3 ? undefined : 'lazy'}
                className="block h-auto w-full transition-transform duration-[1.1s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span aria-hidden="true" className="glass-dark absolute right-3 bottom-3 grid size-9 place-items-center rounded-full text-white opacity-0 transition-[opacity,transform] duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9" />
                </svg>
              </span>
              <span className="sr-only">Open photo {i + 1} of {photos.length}</span>
            </button>
          </li>
        ))}
      </ul>

      <Sheet open={open !== null} onClose={() => setOpen(null)} labelledBy="lb-title" variant="lightbox" className="h-dvh w-screen text-white">
        {current && open !== null && (
          <div
            className="flex h-full flex-col"
            onKeyDown={onKey}
            onPointerDown={(e) => {
              if (e.pointerType !== 'mouse') touch.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={(e) => {
              const t = touch.current;
              touch.current = null;
              if (!t) return;
              const dx = e.clientX - t.x;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - t.y)) go(dx < 0 ? 1 : -1);
            }}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] md:px-6">
              <div className="min-w-0">
                <p id="lb-title" className="truncate text-sm font-bold">
                  {album.title}
                </p>
                <p className="text-xs text-white/60 tabular-nums" aria-live="polite">
                  {open + 1} of {photos.length}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={current.url}
                  download={fileName(album, album.photos.indexOf(current), current.url)}
                  className="glass-dark hidden h-11 items-center gap-2 rounded-full px-4 text-sm font-bold hover:bg-white/15 sm:inline-flex"
                >
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 2.5v8.5M4.5 7.5 8 11l3.5-3.5M3 13.5h10" />
                  </svg>
                  Download
                </a>
                <button type="button" onClick={share} className="glass-dark inline-flex h-11 items-center rounded-full px-4 text-sm font-bold hover:bg-white/15">
                  {copied ? 'Link copied' : 'Share'}
                </button>
                <CloseButton onClick={() => setOpen(null)} light />
              </div>
            </div>

            {/* Stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 py-4 md:px-24">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={current.url} src={current.url} alt={current.alt} className="photo-in max-h-full max-w-full rounded-lg object-contain shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] select-none" draggable={false} />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous photo"
                    className="glass-dark absolute top-1/2 left-3 hidden size-12 -translate-y-1/2 place-items-center rounded-full transition hover:bg-white/15 md:grid md:left-6"
                  >
                    <Arrow dir="left" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next photo"
                    className="glass-dark absolute top-1/2 right-3 hidden size-12 -translate-y-1/2 place-items-center rounded-full transition hover:bg-white/15 md:grid md:right-6"
                  >
                    <Arrow dir="right" />
                  </button>
                </>
              )}
              {/* Preload neighbours so arrows feel instant. */}
              {photos.length > 1 &&
                [photos[(open + 1) % photos.length], photos[(open - 1 + photos.length) % photos.length]].map((p) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={`pre-${p.url}`} src={p.url} alt="" aria-hidden="true" className="hidden" />
                ))}
            </div>

            {/* Caption + filmstrip */}
            <div className="px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-6">
              <p className="mx-auto max-w-2xl text-center text-sm text-white/75">
                {current.caption ?? current.alt}
                {current.credit && <span className="text-white/45"> · {current.credit}</span>}
              </p>
              {photos.length > 1 && (
                <div ref={strip} className="no-scrollbar mx-auto mt-4 flex max-w-4xl gap-2 overflow-x-auto px-1 py-1">
                  {photos.map((p, i) => (
                    <button
                      key={p.url}
                      type="button"
                      data-i={i}
                      onClick={() => setOpen(i)}
                      aria-label={`Photo ${i + 1}`}
                      aria-current={i === open ? 'true' : undefined}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-[opacity,box-shadow] duration-300 ${
                        i === open ? 'opacity-100 ring-2 ring-white' : 'opacity-45 hover:opacity-80'
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.url} alt="" loading="lazy" className="size-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Sheet>
    </div>
  );
}
