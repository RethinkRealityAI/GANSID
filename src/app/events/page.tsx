import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { SplitText } from '@/components/motion/split-text';
import { YearRing } from '@/components/events/year-ring';
import { CtaBand, DarkBackdrop, GlassCard, HubHead, HubIconGlyph, Wash } from '@/components/page/blocks';
import { gatherings, media, yearEvents } from '@/content/pages/events';

export const metadata: Metadata = {
  title: 'Events',
  description:
    'World Sickle Cell Day, World Inherited Blood Disorders Day, the GANSID Congress and the Roundtable at ASH, plus GANSID’s gatherings around the world.',
};

export default function EventsPage() {
  return (
    <>
      {/* The year, as the hero */}
      <section
        id="wibd"
        aria-labelledby="year-h"
        className="relative isolate scroll-mt-24 overflow-hidden bg-[#0d0809] pt-[calc(var(--header-h)+3rem)] pb-24 text-white md:pb-32"
      >
        <DarkBackdrop />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-white/65">
            <a href="/" className="hover:text-white">
              Home
            </a>{' '}
            / <span className="font-semibold text-white">Events</span>
          </nav>
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow text-coral">Events</p>
            <SplitText as="h1" className="display-xl mt-4" lines={[{ text: 'The GANSID' }, { text: 'year', className: 'text-coral' }]} />
            <span id="year-h" className="sr-only">
              The GANSID year
            </span>
            <p className="lede fade-up mt-6 text-white/75">
              Two global awareness days, an annual Congress and a leaders’ roundtable come round every year. Pick one to see how you can take part.
            </p>
          </div>
          <div className="mt-14">
            <YearRing events={yearEvents} />
          </div>
        </div>
      </section>

      {/* Gatherings */}
      <section aria-labelledby="gather-h" className="relative isolate overflow-hidden bg-paper py-24 md:py-32">
        <Wash />
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <HubHead
              eyebrow="Gatherings"
              lines={['Meeting the', 'community where it is']}
              tone="teal"
              intro="From a pre-launch meeting in Lagos to roundtables in Freetown and at ASH, GANSID convenes organizations, clinicians and partners in person and online."
              id="gather-h"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/roundtable-freetown.webp"
              alt="Participants at the GANSID roundtable in Freetown, Sierra Leone"
              className="mt-10 hidden aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[0_40px_80px_-40px_rgb(26_60_110/0.5)] lg:block"
            />
          </div>
          <ol className="relative border-l-2 border-dashed border-teal/30 pl-8">
            {gatherings.map((g) => (
              <li key={g.name} className="reveal relative pb-8 last:pb-0">
                <span aria-hidden="true" className="absolute top-6 -left-[2.6rem] grid size-5 place-items-center rounded-full bg-teal ring-4 ring-teal-soft">
                  <span className="size-1.5 rounded-full bg-white" />
                </span>
                <div className="glass rounded-[1.5rem] p-5 md:p-6">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span className="font-bold text-teal">{g.date}</span>
                    <span className="flex items-center gap-1.5 text-ink-soft">
                      <HubIconGlyph name="MapPin" className="size-4" />
                      {g.place}
                    </span>
                  </div>
                  <h3 className="heading-lg mt-2">{g.name}</h3>
                  <p className="mt-1 text-ink-soft">{g.body}</p>
                  {g.href && (
                    <a href={g.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-teal hover:text-ink">
                      {g.href.startsWith('/media') ? 'See the photos' : 'Read more'} <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Members' events + media */}
      <section aria-labelledby="members-h" className="relative isolate overflow-hidden bg-mist py-24 md:py-32">
        <Wash variant="b" />
        <div className="container-x grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <GlassCard tone="red" second="coral">
            <p className="eyebrow text-red">Members’ events</p>
            <h2 id="members-h" className="display-md mt-3">
              Hosting something? Tell us
            </h2>
            <p className="mt-4 text-ink-soft">
              Primary members and affiliates can share upcoming events, clinical trial work, and advocacy and policy initiatives through GANSID’s
              channels. Our communications team will get back to you with questions or approval, and the dissemination date.
            </p>
            <a
              href="mailto:media@inheritedblooddisorders.world"
              className="mt-8 inline-flex max-w-full items-center gap-3 rounded-full bg-ink py-2 pr-6 pl-2 font-bold text-white hover:bg-ink-2"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15">
                <HubIconGlyph name="Mail" className="size-4" />
              </span>
              <span className="min-w-0 break-all">media@inheritedblooddisorders.world</span>
            </a>
          </GlassCard>
          <div>
            <p className="eyebrow text-navy">Watch and look back</p>
            <ul className="mt-5 grid grid-cols-2 gap-4">
              {media.map((m, i) => (
                <li key={m.label}>
                  <a
                    href={m.href}
                    className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[1.5rem] p-5 text-white"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={['/photos/pf-stage-toronto.webp', '/photos/d2-stage.webp', '/photos/pf-audience.webp', '/photos/pf-networking.webp'][i]}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                    <span className="font-bold">{m.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Never miss a campaign"
        body="Sign up for GANSID’s newsletter to stay up to date on campaigns, gatherings and the Congress."
        primary={{ label: 'Get the newsletter', href: '/forms/newsletter' }}
        secondary={{ label: 'Follow on Instagram', href: 'https://www.instagram.com/iblooddisorders/' }}
      />
      <OriginalText route="/events/" />
    </>
  );
}
