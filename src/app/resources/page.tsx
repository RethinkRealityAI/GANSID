import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { SplitText } from '@/components/motion/split-text';
import { CtaBand, DarkBackdrop, HubHead, Wash } from '@/components/page/blocks';
import { ResourceLibrary } from '@/components/resources/resource-library';
import { ArrowUpRight } from '@/components/ui/icons';
import { forumGuidelines, policies, resourceGroups } from '@/content/pages/resources';
import { getResources } from '@/lib/cms';
import { LMS_URL } from '@/content/site';

export const metadata: Metadata = {
  title: 'Resources',
  description:
    'Videos, presentations, podcasts and toolkits on sickle cell disease, thalassemia, hemophilia and other inherited blood disorders, plus GANSID’s policies and guidelines.',
};

const learn = [
  { title: 'Patient organization e-course', note: 'Self-paced modules on advocacy, fundraising, leadership and more', href: LMS_URL, ext: true },
  { title: 'Webinars and Congress sessions', note: 'The full video library, with talks from every Congress', href: '/media', ext: false },
  { title: 'Clinician education', note: 'E-training, case management sessions and the Journal Club', href: '/programs/education', ext: false },
];

export default async function ResourcesPage() {
  const resources = await getResources();
  const withItems = resourceGroups.filter((g) => resources.some((r) => r.group === g.id)).length;
  return (
    <>
      <section aria-labelledby="res-h" className="relative isolate overflow-hidden bg-mist pt-[calc(var(--header-h)+3rem)] pb-14 md:pb-16">
        <Wash />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-ink-soft">
            <a href="/" className="hover:text-ink">
              Home
            </a>{' '}
            /{' '}
            <a href="/programs" className="hover:text-ink">
              Programs
            </a>{' '}
            / <span className="font-semibold text-ink">Resources</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="max-w-3xl">
              <p className="eyebrow text-teal">Resources</p>
              <SplitText as="h1" className="display-xl mt-4" lines={[{ text: 'The resource' }, { text: 'library', className: 'text-red' }]} />
              <span id="res-h" className="sr-only">
                The resource library
              </span>
              <p className="lede fade-up mt-6 text-ink-soft">
                Explainer videos, presentations, podcasts and campaign toolkits, sorted by disorder family. Search or filter, then open any item to watch, read or download it.
              </p>
            </div>
            <dl className="fade-up grid grid-cols-2 gap-3 sm:w-80">
              <div className="glass rounded-3xl px-5 py-4">
                <dt className="sr-only">Resources</dt>
                <dd>
                  <span className="block text-4xl font-bold [font-family:var(--font-display)]">{resources.length}</span>
                  <span className="text-sm text-ink-soft">resources</span>
                </dd>
              </div>
              <div className="glass rounded-3xl px-5 py-4">
                <dt className="sr-only">Disorder families covered</dt>
                <dd>
                  <span className="block text-4xl font-bold [font-family:var(--font-display)]">{withItems}</span>
                  <span className="text-sm text-ink-soft">areas covered</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-label="Library" className="bg-paper py-14 md:py-20">
        <div className="container-x">
          <ResourceLibrary items={resources} />
        </div>
      </section>

      {/* Keep learning */}
      <section aria-labelledby="learn-h" className="bg-mist py-20 md:py-24">
        <div className="container-x">
          <HubHead eyebrow="Keep learning" lines={['Courses and', 'recorded talks']} tone="teal" id="learn-h" />
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {learn.map((l, i) => (
              <li key={l.title}>
                <a
                  href={l.href}
                  {...(l.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="lift group flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-ink/8"
                >
                  <span className="text-sm font-bold text-teal tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className="heading-lg mt-4 group-hover:text-red">{l.title}</span>
                  <span className="mt-2 flex-1 text-ink-soft">{l.note}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                    {l.ext ? 'Open the course' : 'Go there'} {l.ext ? <ArrowUpRight className="size-4" /> : <span aria-hidden="true">→</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Policies and guidelines */}
      <section id="policies" aria-labelledby="pol-h" className="relative isolate scroll-mt-24 overflow-hidden bg-navy-deep py-24 text-white md:py-28">
        <DarkBackdrop />
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <HubHead
              eyebrow="Policies and guidelines"
              lines={['How GANSID', 'works']}
              light
              tone="teal"
              intro="The policies GANSID holds itself to, and the ground rules for its community spaces."
              id="pol-h"
            />
            <ul className="mt-10 space-y-3">
              {policies.map((p) => (
                <li key={p.title}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-dark group flex items-center justify-between gap-4 rounded-2xl px-6 py-5 transition hover:bg-white/10"
                  >
                    <span>
                      <span className="block font-bold">{p.title}</span>
                      <span className="mt-1 block text-sm text-white/60">{p.note}</span>
                    </span>
                    <ArrowUpRight className="size-5 shrink-0 text-white/60 transition group-hover:text-white" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <article aria-labelledby="forum-h" className="glass-dark self-start rounded-[2rem] p-6 md:p-8">
            <p className="text-xs font-bold tracking-[0.14em] text-teal uppercase">Community guidelines</p>
            <h3 id="forum-h" className="display-md mt-2">
              The WhatsApp forum
            </h3>
            <p className="mt-3 text-white/75">{forumGuidelines.what}</p>
            <dl className="mt-6 divide-y divide-white/10 border-y border-white/10 text-sm">
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-3">
                <dt className="font-bold text-white/55">Who can join</dt>
                <dd className="text-white/85">{forumGuidelines.who}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-3">
                <dt className="font-bold text-white/55">Why</dt>
                <dd className="text-white/85">{forumGuidelines.objectives.join('. ')}.</dd>
              </div>
            </dl>
            <details className="group mt-2">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-bold [&::-webkit-details-marker]:hidden">
                What we expect of members
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-full ring-1 ring-white/20 transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <ol className="space-y-3 pb-2">
                {forumGuidelines.expectations.map((e, i) => (
                  <li key={e} className="flex gap-3 text-sm text-white/80">
                    <span className="font-bold text-teal tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    {e}
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-xl bg-white/6 px-4 py-3 text-sm text-white/80">{forumGuidelines.consequence}</p>
              <p className="mt-3 text-sm text-white/60">{forumGuidelines.tip}</p>
            </details>
            <a href="/get-involved#whatsapp" className="mt-4 inline-flex items-center gap-2 font-bold text-teal hover:text-white">
              Join the forum <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>
      </section>

      <CtaBand
        title="Have a resource to share?"
        body="Know a guideline, presentation or toolkit that belongs in the library? Tell the team."
        primary={{ label: 'Contact the team', href: '/contact' }}
        secondary={{ label: 'Become a member', href: '/get-involved#join' }}
      />
      <OriginalText route="/resources/" />
    </>
  );
}
