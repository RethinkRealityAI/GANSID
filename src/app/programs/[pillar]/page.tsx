import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SplitText } from '@/components/motion/split-text';
import { CtaBand, DarkBackdrop, HubIconGlyph, TONE } from '@/components/page/blocks';
import { ProgramExplorer } from '@/components/programs/program-explorer';
import { pillarBySlug, pillars } from '@/content/pages/program-pillars';
import { pillarMeta } from '@/content/pages/programs';

export function generateStaticParams() {
  return pillars.map((p) => ({ pillar: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pillar: string }> }): Promise<Metadata> {
  const { pillar } = await params;
  const p = pillarBySlug(pillar);
  if (!p) return {};
  return { title: `${pillarMeta[p.id].name} programs`, description: p.lede };
}

const GLOW: Record<string, string> = {
  red: 'bg-[radial-gradient(45%_60%_at_85%_20%,rgb(215_38_46/0.45),transparent_70%)]',
  coral: 'bg-[radial-gradient(45%_60%_at_85%_20%,rgb(224_106_80/0.45),transparent_70%)]',
  navy: 'bg-[radial-gradient(45%_60%_at_85%_20%,rgb(60_110_190/0.5),transparent_70%)]',
  teal: 'bg-[radial-gradient(45%_60%_at_85%_20%,rgb(0_137_182/0.5),transparent_70%)]',
};

export default async function PillarPage({ params }: { params: Promise<{ pillar: string }> }) {
  const { pillar } = await params;
  const p = pillarBySlug(pillar);
  if (!p) notFound();
  const meta = pillarMeta[p.id];
  const tone = meta.tone;
  const accent = tone === 'navy' ? 'text-teal' : tone === 'red' ? 'text-coral' : TONE[tone].text;
  const others = pillars.filter((o) => o.id !== p.id);

  return (
    <>
      <section aria-labelledby="pillar-h" className="relative isolate overflow-hidden bg-ink pt-[calc(var(--header-h)+3rem)] pb-16 text-white md:pb-20">
        <DarkBackdrop />
        <div aria-hidden="true" className={`absolute inset-0 -z-10 ${GLOW[tone]}`} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 right-[-2rem] -z-10 text-[clamp(12rem,32vw,30rem)] leading-none font-bold text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.12)] [font-family:var(--font-display)]"
        >
          {p.number}
        </span>
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-white/65">
            <a href="/" className="hover:text-white">Home</a> / <a href="/programs" className="hover:text-white">Programs</a> /{' '}
            <span aria-current="page" className="font-semibold text-white">{meta.name}</span>
          </nav>

          {/* Pillar switcher: same four on every pillar page */}
          <nav aria-label="Program pillars" className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
            {pillars.map((o) => {
              const on = o.id === p.id;
              return (
                <a
                  key={o.id}
                  href={`/programs/${o.slug}`}
                  aria-current={on ? 'page' : undefined}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap transition ${
                    on ? 'bg-white text-ink' : 'bg-white/8 text-white/75 ring-1 ring-white/15 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <span className={`text-xs ${on ? TONE[pillarMeta[o.id].tone].text : 'text-white/50'}`}>{o.number}</span>
                  {pillarMeta[o.id].name}
                </a>
              );
            })}
          </nav>

          <div className="mt-12 flex items-center gap-4">
            <span aria-hidden="true" className={`h-px w-10 ${TONE[tone].solid}`} />
            <p className={`eyebrow ${accent}`}>
              Pillar {p.number} · {meta.name}
            </p>
          </div>
          <SplitText as="h1" className="display-lg mt-6 max-w-4xl" lines={p.title.map((t, i) => ({ text: t, className: i === 1 ? accent : undefined }))} />
          <span id="pillar-h" className="sr-only">{meta.name} programs</span>
          <p className="lede fade-up mt-6 max-w-3xl text-white/75">{p.lede}</p>

          <dl className={`fade-up mt-12 grid grid-cols-1 gap-3 ${p.highlights.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {p.highlights.map((h) => (
              <div key={h.label} className="glass-dark rounded-3xl px-6 py-5">
                <dt className="sr-only">{h.label}</dt>
                <dd>
                  <span className="block text-3xl font-bold [font-family:var(--font-display)] md:text-4xl">{h.value}</span>
                  <span className="mt-1 block text-sm text-white/70">{h.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="list-h" className="bg-paper py-20 md:py-24">
        <div className="container-x">
          <div className="grid grid-cols-1 items-end gap-6 border-b border-ink/10 pb-10 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className={`eyebrow ${TONE[tone].text}`}>{p.programs.length} programs</p>
              <h2 id="list-h" className="heading-xl mt-3">
                Explore {meta.name.toLowerCase()} programs
              </h2>
              <div className="mt-4 max-w-3xl space-y-4 text-lg text-ink-soft">
                {p.intro.map((t) => (
                  <p key={t.slice(0, 20)}>{t}</p>
                ))}
              </div>
            </div>
            <a href="/programs#map" className="text-sm font-semibold text-ink-soft hover:text-ink">
              ← All programs
            </a>
          </div>
          <div className="pt-10">
            <ProgramExplorer programs={p.programs} tone={tone} />
          </div>
        </div>
      </section>

      <section aria-labelledby="others-h" className="bg-mist py-20">
        <div className="container-x">
          <h2 id="others-h" className="heading-xl">The other pillars</h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {others.map((o) => {
              const m = pillarMeta[o.id];
              return (
                <li key={o.id}>
                  <a href={`/programs/${o.slug}`} className="group flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-ink/8 transition hover:-translate-y-0.5 hover:shadow-lg">
                    <span className="flex items-center justify-between">
                      <span className={`grid size-11 place-items-center rounded-xl ${TONE[m.tone].soft}`}>
                        <HubIconGlyph name={m.icon} />
                      </span>
                      <span className="text-sm font-bold text-ink-soft">{o.number}</span>
                    </span>
                    <span className="heading-lg mt-5 group-hover:text-red">{m.name}</span>
                    <span className="mt-2 text-ink-soft">{m.line}</span>
                    <span className="mt-4 text-sm font-semibold text-ink">{o.programs.length} programs →</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Part of a patient organization?"
        body="Primary membership opens GANSID’s training, mentorship and capacity-building programs to your organization."
        primary={{ label: 'Ways to get involved', href: '/get-involved' }}
        secondary={{ label: 'Contact the team', href: '/contact' }}
      />
      <OriginalText route={`/programs/${pillar}/`} />
    </>
  );
}
