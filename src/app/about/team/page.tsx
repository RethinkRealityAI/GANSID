import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { SplitText } from '@/components/motion/split-text';
import { PeopleDeck } from '@/components/people/people-deck';
import { PersonPhoto } from '@/components/page/person-photo';
import { Button } from '@/components/ui/button';
import { Wash } from '@/components/page/blocks';
import { team } from '@/content/pages/people';

export const metadata: Metadata = {
  title: 'The Team',
  description: 'The people who run GANSID’s programs day to day.',
};

export default function TeamPage() {
  const [lead, ...rest] = team;
  return (
    <>
    <section aria-labelledby="team-h" className="relative isolate overflow-hidden bg-mist pt-[calc(var(--header-h)+3rem)] pb-24 md:pb-32">
      <Wash />
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="fade-up text-sm text-ink-soft">
          <a href="/" className="hover:text-ink">Home</a> / <a href="/about" className="hover:text-ink">About</a> /{' '}
          <span className="font-semibold text-ink">The Team</span>
        </nav>
        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="eyebrow text-teal">The Team</p>
            <SplitText as="h1" className="display-lg mt-4" lines={[{ text: 'The people' }, { text: 'behind the work', className: 'text-teal' }]} />
            <span id="team-h" className="sr-only">The Team</span>
            <p className="lede fade-up mt-6 text-ink-soft">
              From the clinician platform and the global registry to membership and the Journal Club, this team keeps GANSID’s programs running.
            </p>
          </div>
          {/* The CEO, featured */}
          <figure className="relative isolate">
            <span aria-hidden="true" className="absolute -top-8 -left-8 -z-10 size-64 rounded-full bg-red/25 blur-3xl" />
            <span aria-hidden="true" className="absolute -right-6 -bottom-8 -z-10 size-56 rounded-full bg-teal/25 blur-3xl" />
            <div className="glass grid grid-cols-1 gap-5 rounded-[2rem] p-5 sm:grid-cols-[10rem_1fr] sm:items-center">
              <PersonPhoto name={lead.name} src={lead.photo} className="aspect-square w-full rounded-[1.5rem]" />
              <figcaption>
                <p className="eyebrow text-red">{lead.role}</p>
                <p className="heading-xl mt-1">{lead.name}</p>
                <p className="mt-2 text-sm text-ink-soft">{lead.bio[2] ?? lead.bio[0]}</p>
              </figcaption>
            </div>
          </figure>
        </div>
        <div className="mt-16">
          <PeopleDeck people={rest} />
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          <Button href="/about/board" variant="dark">Board of Directors</Button>
          <Button href="/get-involved#volunteer" variant="ghost">Join us as a volunteer</Button>
        </div>
      </div>
    </section>
    <OriginalText route="/about/team/" tone="light" />
    </>
  );
}
