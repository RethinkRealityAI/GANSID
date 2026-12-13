'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from '@/components/ui/icons';
import { YtThumb } from './yt-thumb';
import { videoKinds, type Video, type VideoKind } from '@/content/pages/media';


function PlayGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
    </svg>
  );
}

/**
 * A theatre: one large stage and a playlist beside it. Nothing from YouTube
 * loads until someone presses play (the stage shows the thumbnail), which
 * keeps the page light and avoids third-party cookies until asked
 * (youtube-nocookie). Filters narrow the playlist by kind; #v=<id> deep-links
 * a video.
 */
export function VideoTheatre({ videos }: { videos: Video[] }) {
  const [kind, setKind] = useState<VideoKind | 'all'>('all');
  const [current, setCurrent] = useState(videos[0].id);
  const [playing, setPlaying] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const list = useMemo(() => (kind === 'all' ? videos : videos.filter((v) => v.kind === kind)), [kind, videos]);
  const v = videos.find((x) => x.id === current) ?? videos[0];
  const kindLabel = videoKinds.find((k) => k.id === v.kind)?.label;
  const visible = showAll ? list : list.slice(0, 8);

  useEffect(() => {
    const m = location.hash.match(/v=([\w-]+)/);
    if (m && videos.some((x) => x.id === m[1])) setCurrent(m[1]);
  }, [videos]);

  const pick = (id: string) => {
    setCurrent(id);
    setPlaying(true);
    history.replaceState(null, '', `#v=${id}`);
    const el = stageRef.current;
    if (el && el.getBoundingClientRect().top < 60) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-8">
      {/* Stage */}
      <div ref={stageRef} className="min-w-0">
        <div className="relative aspect-video overflow-hidden rounded-[1.75rem] bg-[radial-gradient(80%_80%_at_30%_20%,rgb(155_21_25/0.55),rgb(16_10_12))] shadow-[0_50px_100px_-40px_rgb(0_0_0/0.8)] ring-1 ring-white/10">
          {playing ? (
            <iframe
              key={v.id}
              src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`}
              title={v.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 grid size-full place-items-center text-left focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white"
            >
              <YtThumb key={v.id} id={v.id} className="pick-in absolute inset-0 size-full scale-[1.02] object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/10" />
              <span className="glass-dark relative grid size-20 place-items-center rounded-full text-white transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110 md:size-24">
                <PlayGlyph className="ml-1 size-8 md:size-9" />
                <span className="sr-only">Play {v.title}</span>
              </span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden p-5 md:block md:p-8">
                <span className="text-xs font-bold tracking-[0.14em] text-coral uppercase">{kindLabel}</span>
                <span className="mt-2 line-clamp-2 block text-lg font-bold text-white md:text-2xl">{v.title}</span>
              </span>
            </button>
          )}
        </div>
        <div key={v.id} className="pick-in mt-6 grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
          <div>
            {v.meta && <p className="text-sm font-bold text-coral">{v.meta}</p>}
            <h3 className="heading-xl mt-2 text-white">{v.title}</h3>
            {v.people && <p className="mt-3 text-white/80">{v.people}</p>}
            {v.summary && <p className="mt-2 max-w-2xl text-white/60">{v.summary}</p>}
          </div>
          <a
            href={`https://www.youtube.com/watch?v=${v.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-sm font-semibold text-white/80 ring-1 ring-white/20 transition hover:bg-white/10 hover:text-white"
          >
            Watch on YouTube <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>

      {/* Playlist */}
      <div className="min-w-0">
        <div role="group" aria-label="Filter videos" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0">
          {[{ id: 'all' as const, label: 'All' }, ...videoKinds].map((k) => {
            const on = kind === k.id;
            const n = k.id === 'all' ? videos.length : videos.filter((x) => x.kind === k.id).length;
            return (
              <button
                key={k.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setKind(k.id);
                  setShowAll(false);
                }}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-bold whitespace-nowrap transition ${
                  on ? 'bg-white text-ink' : 'bg-white/8 text-white/70 ring-1 ring-white/12 hover:bg-white/14 hover:text-white'
                }`}
              >
                {k.label} <span className={`ml-1 tabular-nums ${on ? 'text-ink-soft' : 'text-white/40'}`}>{n}</span>
              </button>
            );
          })}
        </div>
        <ol aria-label="Playlist" className="mt-4 space-y-1.5 lg:max-h-[32rem] lg:overflow-y-auto lg:pr-1 [scrollbar-color:rgb(255_255_255/0.2)_transparent] [scrollbar-width:thin]">
          {visible.map((x) => {
            const on = x.id === current;
            return (
              <li key={`${kind}-${x.id}`} className="pick-in">
                <button
                  type="button"
                  aria-current={on ? 'true' : undefined}
                  onClick={() => pick(x.id)}
                  className={`group flex w-full items-center gap-3 rounded-2xl p-2 text-left transition ${on ? 'bg-white/12 ring-1 ring-white/20' : 'hover:bg-white/6'}`}
                >
                  <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-red/35 to-white/5">
                    <YtThumb id={x.id} lazy className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    {on && (
                      <span className="absolute inset-0 grid place-items-center bg-black/45 text-white">
                        <PlayGlyph className="size-5" />
                      </span>
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className={`line-clamp-2 text-sm leading-snug font-bold ${on ? 'text-white' : 'text-white/85'}`}>{x.title}</span>
                    {x.meta && <span className="mt-1 line-clamp-1 block text-xs text-white/50">{x.meta}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        {list.length > visible.length && (
          <button type="button" onClick={() => setShowAll(true)} className="mt-3 w-full rounded-2xl py-3 text-sm font-bold text-white/75 ring-1 ring-white/15 transition hover:bg-white/8 hover:text-white">
            Show all {list.length}
          </button>
        )}
      </div>
    </div>
  );
}
