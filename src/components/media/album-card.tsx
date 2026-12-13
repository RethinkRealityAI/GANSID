import Link from 'next/link';
import { eventTypeLabels, type Album, type EventType } from '@/lib/cms/types';

/** Art for albums whose photos haven't been moved over yet, tinted by event type. */
export const EVENT_TINT: Record<EventType, string> = {
  congress: 'from-red via-crimson to-[#2a0d10]',
  roundtable: 'from-navy via-navy-deep to-[#0b1220]',
  seminar: 'from-teal via-[#0a5a6e] to-[#06232b]',
  'awareness-day': 'from-coral via-red to-[#3a1012]',
  advocacy: 'from-crimson via-[#5a1218] to-[#1b0b0d]',
  consultation: 'from-[#4a3b3e] via-ink to-[#0d0809]',
};

export const EVENT_DOT: Record<EventType, string> = {
  congress: 'bg-red',
  roundtable: 'bg-navy',
  seminar: 'bg-teal',
  'awareness-day': 'bg-coral',
  advocacy: 'bg-crimson',
  consultation: 'bg-ink-soft',
};

export function EventPill({ type, light = true }: { type: EventType; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${light ? 'glass-dark text-white' : 'bg-white text-ink ring-1 ring-ink/10'}`}
    >
      <span aria-hidden="true" className={`size-1.5 rounded-full ${EVENT_DOT[type]} ${light ? 'ring-1 ring-white/40' : ''}`} />
      {eventTypeLabels[type]}
    </span>
  );
}

/**
 * An album as a stack of prints: the cover on top, two sheets behind that
 * fan out on hover. Albums still on the old site get tinted art instead.
 */
export function AlbumCard({ album, featured = false, headingLevel = 3 }: { album: Album; featured?: boolean; headingLevel?: 2 | 3 }) {
  const cover = album.cover ?? album.photos[0];
  const n = album.photos.length;
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <Link href={`/media/albums/${album.slug}`} className="group relative block h-full rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
      {/* Sheets behind */}
      <span aria-hidden="true" className="absolute inset-x-5 -top-1.5 bottom-3 rounded-[1.75rem] bg-ink/10 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5 group-hover:-rotate-2" />
      <span aria-hidden="true" className="absolute inset-x-2.5 -top-0.5 bottom-1.5 rounded-[1.75rem] bg-ink/15 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:rotate-1" />
      <span
        className={`relative isolate flex h-full flex-col justify-end overflow-hidden rounded-[1.75rem] text-white shadow-[0_18px_40px_-28px_rgb(27_20_22/0.7)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:shadow-[0_28px_60px_-28px_rgb(27_20_22/0.75)] ${
          featured ? 'min-h-[22rem] md:min-h-[30rem]' : 'aspect-[4/3.4]'
        }`}
      >
        {cover ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover.url}
              alt=""
              width={cover.width}
              height={cover.height}
              loading={featured ? undefined : 'lazy'}
              className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
            />
            <span aria-hidden="true" className={`absolute inset-0 -z-10 bg-gradient-to-t ${featured ? 'from-black/90 via-black/55 to-black/10 md:via-black/30' : 'from-black/85 via-black/25 to-black/5'}`} />
          </>
        ) : (
          <span aria-hidden="true" className={`absolute inset-0 -z-10 bg-gradient-to-br ${EVENT_TINT[album.eventType]}`}>
            <span className="absolute -top-6 -right-3 font-display text-[9rem] leading-none font-bold text-white/[0.07] select-none">{album.date.slice(0, 4)}</span>
            <span className="absolute -bottom-20 -left-16 size-64 rounded-full bg-white/10 blur-3xl" />
          </span>
        )}

        <span className="absolute top-4 right-4 left-4 flex items-start justify-between gap-3">
          <EventPill type={album.eventType} />
          <span className="glass-dark rounded-full px-2.5 py-1 text-xs font-bold text-white/90">{n > 0 ? `${n} ${n === 1 ? 'photo' : 'photos'}` : 'Moving over'}</span>
        </span>

        <span className={`block p-5 md:p-6 ${featured ? 'md:p-8' : ''}`}>
          <span className="block text-xs font-bold tracking-[0.12em] text-white/70 uppercase">
            {album.dateLabel}
            {album.location ? ` · ${album.location}` : ''}
          </span>
          <H className={`mt-2 ${featured ? 'display-md' : 'heading-lg'} text-balance`}>{album.title}</H>
          {featured && album.summary && <span className="mt-3 hidden max-w-xl text-white/80 sm:block">{album.summary}</span>}
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white/90">
            {n > 0 ? 'Open album' : 'See where the photos are'}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}
