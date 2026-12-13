'use client';

import Link from 'next/link';
import { FilterChip, SearchField, matches, useUrlFilters } from '@/components/ui/filters';
import { employmentLabels, workplaceLabels, type Employment, type Job } from '@/lib/cms/types';

export const regionsLabel = (job: Job, names: Record<string, string>, total: number) =>
  job.regions.length === 0 || job.regions.length === total ? `All ${total} regions` : job.regions.map((r) => names[r] ?? r).join(', ');

/** Open roles with search and filters by type of role and region. Filters live in the URL. */
export function JobBoard({ jobs, regionNames }: { jobs: Job[]; regionNames: Record<string, string> }) {
  const [f, set, reset] = useUrlFilters({ q: '', type: '', region: '' });
  const total = Object.keys(regionNames).length;
  const types = [...new Set(jobs.map((j) => j.employment))] as Employment[];

  const inRegion = (j: Job, r: string) => !r || j.regions.length === 0 || j.regions.includes(r);
  const hit = (j: Job, ignore?: 'type' | 'region') =>
    (ignore === 'type' || !f.type || j.employment === f.type) &&
    (ignore === 'region' || inRegion(j, f.region)) &&
    matches(f.q, j.title, j.summary, employmentLabels[j.employment], workplaceLabels[j.workplace], ...j.regions.map((r) => regionNames[r]), ...j.sections.flatMap((s) => s.items));

  const open = jobs.filter((j) => j.status === 'open' && hit(j));
  const filtered = Boolean(f.q || f.type || f.region);

  return (
    <div>
      <SearchField value={f.q} onChange={(v) => set('q', v)} label="Search roles" placeholder="Search by role, skill or region" />

      <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Filter by type of role">
          <FilterChip on={!f.type} onClick={() => set('type', '')}>
            All roles
          </FilterChip>
          {(['volunteer', 'staff', 'contract', 'internship'] as Employment[]).map((t) => {
            const n = jobs.filter((j) => j.status === 'open' && j.employment === t && hit(j, 'type')).length;
            if (!types.includes(t) && n === 0) return null;
            return (
              <FilterChip key={t} on={f.type === t} onClick={() => set('type', f.type === t ? '' : t)} count={n}>
                {employmentLabels[t]}
              </FilterChip>
            );
          })}
        </div>
        <label className="flex items-center gap-3 text-sm font-semibold text-ink-soft">
          Region
          <span className="relative">
            <select
              value={f.region}
              onChange={(e) => set('region', e.target.value)}
              className="h-10 appearance-none rounded-full bg-white pr-9 pl-4 font-bold text-ink ring-1 ring-ink/10 outline-none focus:ring-2 focus:ring-ink"
            >
              <option value="">Anywhere</option>
              {Object.entries(regionNames).map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
            <svg viewBox="0 0 12 12" className="pointer-events-none absolute top-1/2 right-3.5 size-3 -translate-y-1/2" aria-hidden="true">
              <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
        </label>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-ink-soft">
          {open.length} open {open.length === 1 ? 'role' : 'roles'}
          {f.region ? ` in ${regionNames[f.region]}` : ''}
        </p>
        {filtered && (
          <button type="button" onClick={reset} className="text-sm font-bold text-red underline decoration-red/30 underline-offset-4 hover:decoration-red">
            Clear filters
          </button>
        )}
      </div>

      {open.length === 0 ? (
        <div className="mt-4 rounded-[1.75rem] border-2 border-dashed border-ink/10 p-8 md:p-12">
          <p className="heading-lg">No open roles match</p>
          <p className="mt-2 max-w-lg text-ink-soft">Try another region or type of role. You can also tell GANSID what you’d like to help with through the volunteer interest form.</p>
          <button type="button" onClick={reset} className="mt-5 font-bold text-ink underline underline-offset-4">
            Show all roles
          </button>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {open.map((j, i) => (
            <li key={j.slug} className="pick-in" style={{ animationDelay: `${i * 50}ms` }}>
              <Link
                href={`/get-involved/jobs/${j.slug}`}
                className="lift group grid grid-cols-1 gap-5 rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-8"
              >
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blush px-2.5 py-1 text-xs font-bold text-crimson">{employmentLabels[j.employment]}</span>
                    <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-bold text-ink-soft">{workplaceLabels[j.workplace]}</span>
                    <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-bold text-ink-soft">{j.hours}</span>
                    {j.openingsNote && <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-bold text-ink-soft">{j.openingsNote}</span>}
                  </span>
                  <span className="heading-xl mt-3 block">{j.title}</span>
                  <span className="mt-2 line-clamp-2 block max-w-3xl text-ink-soft">{j.summary}</span>
                  <span className="mt-3 block text-sm text-ink-soft">
                    <span className="font-semibold text-ink">{regionsLabel(j, regionNames, total)}</span> · Reports to the {j.reportsTo} · {j.postedLabel}
                  </span>
                </span>
                <span className="inline-flex items-center gap-3 self-end font-bold text-red md:self-center">
                  View and apply
                  <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-red text-white transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
