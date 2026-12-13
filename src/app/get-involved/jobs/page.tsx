import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { JobBoard } from '@/components/involve/job-board';
import { SplitText } from '@/components/motion/split-text';
import { CtaBand, DarkBackdrop } from '@/components/page/blocks';
import { forms } from '@/content/pages/involve';
import { regionDirectory } from '@/content/pages/regions';
import { getJobs } from '@/lib/cms';

export const metadata: Metadata = {
  title: 'Jobs and volunteer roles',
  description: 'Open roles at GANSID. Search by region or type of role, then apply online.',
};

export default async function JobsPage() {
  const jobs = await getJobs();
  const open = jobs.filter((j) => j.status === 'open');
  const regionNames = Object.fromEntries(regionDirectory.map((r) => [r.id, r.name]));
  const regionsWithRoles = new Set(open.flatMap((j) => (j.regions.length ? j.regions : Object.keys(regionNames))));

  return (
    <>
      <section aria-labelledby="jobs-h" className="relative isolate overflow-hidden bg-[#0d0809] pt-[calc(var(--header-h)+3rem)] pb-20 text-white md:pb-24">
        <DarkBackdrop />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-white/65">
            <a href="/" className="hover:text-white">
              Home
            </a>{' '}
            /{' '}
            <a href="/get-involved" className="hover:text-white">
              Get involved
            </a>{' '}
            / <span className="font-semibold text-white">Jobs</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="max-w-3xl">
              <p className="eyebrow text-coral">Jobs and volunteer roles</p>
              <SplitText as="h1" className="display-xl mt-4" lines={[{ text: 'Work with' }, { text: 'GANSID', className: 'text-coral' }]} />
              <span id="jobs-h" className="sr-only">
                Work with GANSID
              </span>
              <p className="lede fade-up mt-6 text-white/75">Open roles across the network. Search by region or type of role, read what each one involves, then apply online.</p>
            </div>
            <dl className="fade-up grid grid-cols-2 gap-3">
              {[
                { v: open.length, l: open.length === 1 ? 'open role' : 'open roles' },
                { v: regionsWithRoles.size, l: 'regions hiring' },
              ].map((s) => (
                <div key={s.l} className="glass-dark rounded-3xl px-6 py-4">
                  <dd className="text-4xl font-bold [font-family:var(--font-display)]">{s.v}</dd>
                  <dt className="mt-1 text-sm text-white/60">{s.l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-label="Open roles" className="bg-mist py-16 md:py-20">
        <div className="container-x">
          <JobBoard jobs={jobs} regionNames={regionNames} />
        </div>
      </section>

      <CtaBand
        title="No role that fits?"
        body="Tell GANSID what you’d like to help with. Volunteers support advocacy, writing, photography, data entry, fundraising, social media and more."
        primary={{ label: 'Volunteer interest form', href: forms.volunteer }}
        secondary={{ label: 'Get updates by email', href: forms.newsletter }}
      />
      <OriginalText route="/get-involved/jobs/" />
    </>
  );
}
