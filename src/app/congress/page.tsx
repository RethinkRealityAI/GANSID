import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { CountUp, ScrollWords } from '@/components/motion/split-text';
import { Button } from '@/components/ui/button';
import { PersonPhoto } from '@/components/page/person-photo';
import {
  Chips,
  CtaBand,
  DarkBackdrop,
  GlassCard,
  HubHead,
  HubIconGlyph,
  PhotoHero,
  TONE,
  Wash,
} from '@/components/page/blocks';
import {
  coChairs,
  committees,
  congressFacts,
  congressHero,
  editions,
  features,
  focus,
  gallery,
  photosUrl,
  sponsors,
  theme,
  whyIndia,
} from '@/content/pages/congress';

export const metadata: Metadata = {
  title: 'Congress',
  description: congressHero.lede,
};

export default function CongressPage() {
  return (
    <>
      <PhotoHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Congress' }]}
        eyebrow={congressHero.eyebrow}
        title={congressHero.title}
        lede={congressHero.lede}
        photo={congressHero.photo}
        photoAlt={congressHero.photoAlt}
        aside={
          <div className="glass-dark rounded-3xl bg-ink/40 p-6">
            <p className="text-xs font-bold tracking-[0.14em] text-coral uppercase">HICC · Hyderabad, India</p>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5">
              {congressFacts.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <CountUp value={f.value} className="block text-4xl font-bold [font-family:var(--font-display)]" />
                    <span className="mt-1 block text-sm text-white/70">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        }
      >
        <Button href={photosUrl}>Relive the photos</Button>
        <Button href="#editions" variant="ghost-light">
          Every Congress
        </Button>
      </PhotoHero>

      {/* Theme + focus */}
      <section aria-labelledby="theme-h" className="relative isolate overflow-hidden bg-paper py-24 md:py-32">
        <Wash />
        <div className="container-x">
          <p className="eyebrow text-red">The 2026 theme</p>
          <h2 id="theme-h" className="sr-only">
            The 2026 theme
          </h2>
          <ScrollWords text={theme} className="mt-6 max-w-5xl text-3xl leading-tight font-semibold tracking-tight md:text-5xl" />
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {focus.map((f, i) => (
              <GlassCard key={f.title} tone={f.tone} second={i % 2 ? 'red' : 'teal'} className="reveal">
                <span className={`grid size-12 place-items-center rounded-2xl ${TONE[f.tone].soft}`}>
                  <HubIconGlyph name={f.icon} className="size-6" />
                </span>
                <p className="mt-6 text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">Priority 0{i + 1}</p>
                <h3 className="heading-lg mt-1">{f.title}</h3>
                <p className="mt-2 text-ink-soft">{f.body}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Co-chairs */}
      <section aria-labelledby="chairs-h" className="relative isolate overflow-hidden bg-mist py-24 md:py-32">
        <Wash variant="b" />
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div>
            <HubHead
              eyebrow="Message from the co-chairs"
              lines={['More than a', 'scientific meeting']}
              tone="teal"
              intro={coChairs.intro}
              id="chairs-h"
            />
            <ul className="mt-10 flex flex-wrap gap-4">
              {coChairs.people.map((p) => (
                <li key={p.name} className="glass flex items-center gap-4 rounded-full py-2 pr-6 pl-2">
                  <PersonPhoto name={p.name} src={p.photo} className="size-14 rounded-full" />
                  <span>
                    <span className="block font-bold">{p.name}</span>
                    <span className="block text-sm text-ink-soft">{p.role}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <ol className="space-y-5">
            {coChairs.pillars.map((p, i) => (
              <li key={p.title} className="reveal">
                <GlassCard tone={(['red', 'teal', 'coral'] as const)[i]} second="navy">
                  <div className="flex gap-6">
                    <span className="text-6xl leading-none font-bold text-ink/10 [font-family:var(--font-display)]">{i + 1}</span>
                    <div>
                      <h3 className="heading-lg">{p.title}</h3>
                      <p className="mt-2 text-ink-soft">{p.body}</p>
                    </div>
                  </div>
                </GlassCard>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why India */}
      <section aria-labelledby="india-h" className="relative isolate overflow-hidden bg-[#0d0809] py-24 text-white md:py-32">
        <DarkBackdrop />
        <div className="container-x">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end">
            <HubHead eyebrow="Why India" lines={['Where the need', 'is greatest']} light intro={whyIndia.lede} id="india-h" />
            <div className="grid grid-cols-2 gap-4">
              {whyIndia.missions.map((m) => (
                <div key={m.year} className="glass-dark rounded-3xl p-6">
                  <p className="text-xs font-bold tracking-[0.14em] text-coral uppercase">Target</p>
                  <CountUp value={m.year} className="mt-2 block text-5xl font-bold [font-family:var(--font-display)] md:text-6xl" />
                  <p className="mt-2 text-sm text-white/75">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {whyIndia.points.map((p, i) => (
                <li key={p} className="glass-dark reveal flex gap-4 rounded-3xl p-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-coral/20 text-sm font-bold text-coral">{i + 1}</span>
                  <p className="text-white/80">{p}</p>
                </li>
              ))}
            </ul>
            <figure className="relative isolate min-h-72 overflow-hidden rounded-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/congress-welcome-arch.webp" alt="The GANSID welcome arch at HICC" className="absolute inset-0 -z-10 size-full object-cover" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <figcaption className="flex h-full flex-col justify-end p-6">
                <p className="text-xs font-bold tracking-[0.14em] text-coral uppercase">The venue</p>
                <p className="mt-2 text-white/85">{whyIndia.venue}</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* On the floor */}
      <section aria-labelledby="floor-h" className="relative isolate overflow-hidden bg-paper py-24 md:py-32">
        <Wash />
        <div className="container-x">
          <HubHead eyebrow="Beyond the sessions" lines={['On the', 'exhibition floor']} id="floor-h" />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {features.map((f, i) => (
              <GlassCard key={f.title} tone={(['red', 'teal', 'navy', 'coral'] as const)[i]} second={i % 2 ? 'coral' : 'teal'} className="reveal">
                <div className="flex items-start gap-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-white">
                    <HubIconGlyph name={f.icon} className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">{f.tag}</p>
                    <h3 className="heading-lg mt-1">{f.title}</h3>
                    <p className="mt-2 text-ink-soft">{f.body}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gallery-h" className="bg-mist py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <HubHead eyebrow="Photos" lines={['Three days', 'in Hyderabad']} tone="coral" id="gallery-h" />
            <Button href={photosUrl} variant="dark">
              See every gallery
            </Button>
          </div>
          <ul className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4 [&>li]:mb-4">
            {gallery.map((g, i) => (
              <li key={g.src} className="reveal group relative break-inside-avoid overflow-hidden rounded-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/3]'
                  }`}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* People behind it */}
      <section aria-labelledby="people-h" className="relative isolate overflow-hidden bg-paper py-24 md:py-32">
        <Wash variant="b" />
        <div className="container-x">
          <HubHead eyebrow="The people behind it" lines={['Committees', 'and sponsors']} tone="teal" id="people-h" />
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <GlassCard tone="teal" second="navy" className="lg:col-span-2">
              <h3 className="heading-lg">Scientific Program Committee</h3>
              <div className="mt-5">
                <Chips items={committees.scientific} />
              </div>
              <h3 className="heading-lg mt-10">Local Planning Team</h3>
              <div className="mt-5">
                <Chips items={committees.local} />
              </div>
              <p className="mt-10 text-ink-soft">
                Speakers, programmes, co-chairs’ messages, e-books and every past Congress:{' '}
                <a href="/site-map/#congress" className="font-semibold text-ink underline underline-offset-4 hover:text-red">
                  the Congress archive
                </a>
                .
              </p>
            </GlassCard>
            <GlassCard tone="red" second="coral">
              <h3 className="heading-lg">Thank you to our sponsors</h3>
              <ul className="mt-6 space-y-4">
                {sponsors.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 ring-1 ring-ink/6 transition hover:ring-ink/20"
                    >
                      <span>
                        <span className="block text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">{s.tier}</span>
                        <span className="block text-2xl font-bold [font-family:var(--font-display)]">{s.name}</span>
                      </span>
                      <span aria-hidden="true" className="text-ink-soft">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Every Congress */}
      <section id="editions" aria-labelledby="editions-h" className="relative isolate scroll-mt-24 overflow-hidden bg-navy-deep py-24 text-white md:py-32">
        <DarkBackdrop />
        <div className="container-x">
          <HubHead eyebrow="Every Congress" lines={['Four years,', 'one growing movement']} light tone="teal" id="editions-h" />
          <ol className="relative mt-16 grid grid-cols-1 gap-6 md:grid-cols-4">
            <span aria-hidden="true" className="grow-x absolute top-6 right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-teal via-coral to-red md:block" />
            {editions.map((e, i) => (
              <li key={e.year} className="reveal relative">
                <span
                  aria-hidden="true"
                  className={`relative z-10 grid size-12 place-items-center rounded-full text-sm font-bold ${
                    i === editions.length - 1 ? 'bg-red text-white shadow-[0_0_0_8px_rgb(215_38_46/0.2)]' : 'bg-white/10 text-white ring-1 ring-white/25'
                  }`}
                >
                  {i + 1}
                </span>
                <div className="glass-dark mt-6 rounded-3xl p-6">
                  <p className="text-5xl font-bold [font-family:var(--font-display)]">{e.year}</p>
                  <p className="mt-1 font-bold">{e.name}</p>
                  <p className="text-sm text-coral">{e.format}</p>
                  <p className="mt-3 text-sm text-white/70">{e.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Be part of the next Congress"
        body="Watch the webcasts from past Congresses, sign up to hear about the next one first, or put your city forward to host a future GANSID Congress."
        primary={{ label: 'Get Congress news', href: '/forms/newsletter' }}
        secondary={{ label: 'Host a future Congress', href: '/gansid-annual-congress-host-bid-form' }}
      />
      <OriginalText route="/congress/" />
    </>
  );
}
