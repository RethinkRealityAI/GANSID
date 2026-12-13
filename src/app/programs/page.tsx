import type { Metadata } from 'next';
import { PageHero } from '@/components/page/page-hero';
import { Button } from '@/components/ui/button';
import { CountUp } from '@/components/motion/split-text';
import { ProgramMap } from '@/components/programs/program-map';
import { CtaBand, DarkBackdrop, HubHead, TONE, Wash } from '@/components/page/blocks';
import { mentorship, programs, wins } from '@/content/pages/programs';
import { LMS_URL } from '@/content/site';

export const metadata: Metadata = {
  title: 'Programs',
  description:
    'GANSID’s programs in advocacy, capacity building, education, and clinical trials and research, for health care providers and patient organizations.',
};

const courses = [
  { src: '/courses/advocacy.webp', name: 'Effective advocacy' },
  { src: '/courses/fundraising.webp', name: 'Fundraising strategies' },
  { src: '/courses/leadership.webp', name: 'Leadership' },
  { src: '/courses/grants.webp', name: 'Grant writing' },
];

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Programs' }]}
        eyebrow="Programs"
        title={['Four ways we', 'move care forward']}
        lede="Advocacy, capacity building, education, and clinical trials and research. Each one serves health care providers, patient organizations, or both."
        photo="/photos/d2-speakers.webp"
        photoAlt="Speakers together on stage at a GANSID session"
        card={{ tag: `${programs.length} programs`, name: 'For clinicians and organizations', note: 'Filter the map below by who you are' }}
      >
        <Button href="#map">Explore the programs</Button>
        <Button href={LMS_URL} variant="ghost">
          Start learning
        </Button>
      </PageHero>

      <section id="map" aria-labelledby="map-h" className="relative isolate scroll-mt-24 overflow-hidden bg-paper py-24 md:py-28">
        <Wash />
        <div className="container-x">
          <HubHead
            eyebrow="The program map"
            lines={['Everything we run,', 'on one board']}
            intro="Choose who you are to bring forward the programs made for you. Tap any program for a short description."
            id="map-h"
          />
          <div className="mt-12">
            <ProgramMap programs={programs} />
          </div>
        </div>
      </section>

      {/* Advocacy wins */}
      <section aria-labelledby="wins-h" className="relative isolate overflow-hidden bg-[#0d0809] py-24 text-white md:py-32">
        <DarkBackdrop />
        <div className="container-x">
          <HubHead eyebrow="Advocacy in action" lines={['What collective', 'advocacy has won']} light id="wins-h" />
        </div>
        <ol className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          style={{ paddingInline: 'max(clamp(1.25rem, 4vw, 4.5rem), calc((100vw - 112rem) / 2 + 4.5rem))', scrollPaddingInline: 'max(clamp(1.25rem, 4vw, 4.5rem), calc((100vw - 112rem) / 2 + 4.5rem))' }}>
          {wins.map((w, i) => (
            <li key={w.title} className="w-[min(20rem,80vw)] shrink-0 snap-start">
              <div className="flex items-center gap-3">
                <span className={`size-3 rounded-full ${TONE[w.tone].solid}`} />
                <span className="text-sm font-bold text-white/70">{w.date}</span>
                {i < wins.length - 1 && <span aria-hidden="true" className="h-px flex-1 bg-white/15" />}
              </div>
              <div className="glass-dark mt-5 h-[calc(100%-2.5rem)] rounded-3xl p-6">
                <h3 className="heading-lg">{w.title}</h3>
                <p className="mt-3 text-sm text-white/75">{w.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Mentorship at a glance */}
      <section aria-labelledby="mentor-h" className="relative isolate overflow-hidden bg-mist py-24 md:py-32">
        <Wash variant="b" />
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div>
            <HubHead
              eyebrow="Mentorship at a glance"
              lines={['Learning from', 'each other']}
              tone="coral"
              intro="Senior physicians share their experience; mentees bring fresh questions. A successful partnership benefits both. The program also supports centres, where requested."
              id="mentor-h"
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/forms/mentor" variant="dark">
                Become a mentor
              </Button>
              <Button href="/forms/mentee" variant="ghost">
                Be mentored
              </Button>
            </div>
          </div>
          <ol className="relative grid grid-cols-1 gap-5 sm:grid-cols-3">
            <span aria-hidden="true" className="flow-line-x absolute top-16 right-8 left-8 hidden h-0.5 sm:block" />
            {mentorship.map((m, i) => (
              <li key={m.unit} className="reveal relative isolate">
                <span aria-hidden="true" className="absolute inset-4 -z-10 rounded-full bg-coral/30 blur-2xl" />
                <div className="glass h-full rounded-[1.75rem] p-6 text-center">
                  <span className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">Step {i + 1}</span>
                  <CountUp value={m.value} className="mt-2 block text-6xl font-bold text-coral [font-family:var(--font-display)]" />
                  <p className="font-bold">{m.unit}</p>
                  <p className="mt-2 text-sm text-ink-soft">{m.label}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Learning */}
      <section aria-labelledby="learn-h" className="bg-paper py-24">
        <div className="container-x">
          <div className="relative isolate grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2rem] bg-navy p-8 text-white md:p-14 lg:grid-cols-2">
            <span aria-hidden="true" className="absolute -top-20 -right-20 -z-10 size-96 rounded-full bg-teal/40 blur-3xl" />
            <div>
              <p className="eyebrow text-teal-soft">Free e-learning</p>
              <h2 id="learn-h" className="display-md mt-3">
                Leadership modules for patient organizations
              </h2>
              <p className="lede mt-4 text-white/75">
                Eight self-paced modules, from advocacy and fundraising to volunteer management, communication and grant writing, written for
                start-ups and seasoned organizations alike.
              </p>
              <div className="mt-8">
                <Button href={LMS_URL} variant="light">
                  Start learning
                </Button>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-4" aria-label="Some of the course topics">
              {courses.map((c, i) => (
                <li key={c.name} className={`glass-dark overflow-hidden rounded-3xl ${i % 2 ? 'translate-y-6' : ''}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <p className="px-4 py-3 font-bold">{c.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Programs are built for members"
        body="Training, mentorship and capacity-building opportunities are available to GANSID’s primary members: patient organizations serving the inherited blood disorders community."
        primary={{ label: 'Apply for membership', href: '/forms/membership' }}
        secondary={{ label: 'All ways to get involved', href: '/get-involved' }}
      />
    </>
  );
}
