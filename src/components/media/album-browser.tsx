'use client';

import { useMemo } from 'react';
import { FilterChip, SearchField, matches, useUrlFilters } from '@/components/ui/filters';
import { eventTypeLabels, type Album, type EventType } from '@/lib/cms/types';
import { AlbumCard } from './album-card';

const year = (a: Album) => a.date.slice(0, 4);

/**
 * All albums with search, event-type and year filters. Filters live in the
 * URL, so "/media/albums?type=roundtable" can be linked from elsewhere.
 * Counts on each chip reflect the other active filters, so a zero means
 * "nothing if you pick this" rather than "nothing at all".
 */
export function AlbumBrowser({ albums }: { albums: Album[] }) {
  const [f, set, reset] = useUrlFilters({ q: '', type: '', year: '' });

  const types = useMemo(() => [...new Set(albums.map((a) => a.eventType))] as EventType[], [albums]);
  const years = useMemo(() => [...new Set(albums.map(year))].sort().reverse(), [albums]);

  const hit = (a: Album, ignore?: 'type' | 'year') =>
    (ignore === 'type' || !f.type || a.eventType === f.type) &&
    (ignore === 'year' || !f.year || year(a) === f.year) &&
    matches(f.q, a.title, a.location, a.dateLabel, eventTypeLabels[a.eventType], a.summary);

  const list = albums.filter((a) => hit(a));
  const filtered = Boolean(f.q || f.type || f.year);
  // Lead with the newest album that has photos, full width, when nothing is filtered.
  const lead = !filtered ? list.find((a) => a.photos.length > 0) : undefined;
  const rest = lead ? list.filter((a) => a !== lead) : list;

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <SearchField value={f.q} onChange={(v) => set('q', v)} label="Search albums" placeholder="Search by event, place or year" />
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0" role="group" aria-label="Filter by year">
          <FilterChip on={!f.year} onClick={() => set('year', '')}>
            Any year
          </FilterChip>
          {years.map((y) => (
            <FilterChip key={y} on={f.year === y} onClick={() => set('year', f.year === y ? '' : y)} count={albums.filter((a) => year(a) === y && hit(a, 'year')).length}>
              {y}
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter by type of event">
        <FilterChip on={!f.type} onClick={() => set('type', '')} count={albums.filter((a) => hit(a, 'type')).length}>
          All events
        </FilterChip>
        {types.map((t) => (
          <FilterChip key={t} on={f.type === t} onClick={() => set('type', f.type === t ? '' : t)} count={albums.filter((a) => a.eventType === t && hit(a, 'type')).length}>
            {eventTypeLabels[t]}
          </FilterChip>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-ink-soft">
          {list.length} {list.length === 1 ? 'album' : 'albums'}
          {f.type ? ` · ${eventTypeLabels[f.type as EventType]}` : ''}
          {f.year ? ` · ${f.year}` : ''}
        </p>
        {filtered && (
          <button type="button" onClick={reset} className="text-sm font-bold text-red underline decoration-red/30 underline-offset-4 hover:decoration-red">
            Clear filters
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="mt-4 rounded-[1.75rem] border-2 border-dashed border-ink/10 p-8 text-center md:p-14">
          <p className="heading-lg">No albums match</p>
          <p className="mx-auto mt-2 max-w-md text-ink-soft">Try another year or event type, or search for a city or country.</p>
          <button type="button" onClick={reset} className="mt-5 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white hover:bg-ink-2">
            Show all albums
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-8 pt-2 sm:grid-cols-2 lg:grid-cols-3">
          {lead && (
            <li key={lead.slug} className="sm:col-span-2 lg:col-span-3">
              <AlbumCard album={lead} featured />
            </li>
          )}
          {rest.map((a) => (
            <li key={a.slug} className="pick-in">
              <AlbumCard album={a} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
