import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AlbumCard } from '@/components/media/album-card';
import { SplitText } from '@/components/motion/split-text';
import { CtaBand, DarkBackdrop, GlassCard, HubHead, TONE, Wash } from '@/components/page/blocks';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from '@/components/ui/icons';
import { newsBySlug } from '@/content/news';
import { eventPages, getEventPage } from '@/content/pages/event-pages';
import { getAlbum } from '@/lib/cms';
import type { Album } from '@/lib/cms/types';

export function generateStaticParams() {
  return eventPages.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = getEventPage((await params).slug);
  return e ? { title: e.name, description: e.lede } : {};
}

const external = (href: string) => /^https?:/.test(href);

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const ev = getEventPage((await params).slug);
  if (!ev) notFound();
  const tone = TONE[ev.tone];
  const albums = (await Promise.all((ev.albums ?? []).map((s) => getAlbum(s)))).filter(Boolean) as Album[];
  const news = (ev.news ?? []).map(newsBySlug).filter((n) => n !== undefined);

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="ev-h" className="relative isolate overflow-hidden bg-[#0d0809] pt-[calc(var(--header-h)+3rem)] pb-20 text-white md:pb-24">
        <DarkBackdrop />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-white/65">
            <a href="/events" className="hover:text-white">
              Events
            </a>{' '}
            / <span className="font-semibold text-white">{ev.name}</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
            <div>
              <p className={`eyebrow ${ev.tone === 'navy' ? 'text-[#8fb0e0]' : tone.text}`}>{ev.kind}</p>
              <SplitText
                as="h1"
                className="display-xl mt-4"
                lines={[{ text: ev.title[0] }, { text: ev.title[1], className: ev.tone === 'navy' ? 'text-[#8fb0e0]' : tone.text }]}
              />
              <span id="ev-h" className="sr-only">
                {ev.name}
              </span>
              {ev.theme && <p className="fade-up mt-6 max-w-2xl text-lg font-semibold text-white">{ev.theme}</p>}
              <p className="lede fade-up mt-4 max-w-2xl text-white/75">{ev.lede}</p>
              {ev.toolkit && (
                <div className="fade-up mt-8 flex flex-wrap gap-3">
                  <Button href={ev.toolkit[0].href} variant="light">
                    Get the {ev.toolkit[0].label.toLowerCase()}
                  </Button>
                  {ev.actions && (
                    <Button href="#take-part" variant="ghost-light">
                      How to take part
                    </Button>
                  )}
                </div>
              )}
            </div>
            <div className="fade-up relative isolate justify-self-start lg:justify-self-end">
              <span aria-hidden="true" className={`absolute -inset-6 -z-10 rounded-full blur-3xl ${tone.blob}`} />
              <div className="glass-dark sheen grid size-56 place-items-center rounded-[2.5rem] text-center md:size-64">
                <div>
                  <p className="font-display text-[5.5rem] leading-none font-bold md:text-[6.5rem]">{ev.date.big}</p>
                  <p className="mt-1 text-lg font-bold">{ev.date.small}</p>
                  <p className="mt-1 text-sm text-white/60">{ev.date.note}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Take part */}
      {ev.actions && (
        <section id="take-part" aria-labelledby="act-h" className="relative isolate scroll-mt-24 overflow-hidden bg-paper py-24 md:py-28">
          <Wash />
          <div className="container-x">
            <HubHead eyebrow="Take part" lines={ev.actions.heading} tone={ev.tone} intro={ev.actions.intro} id="act-h" />
            <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {ev.actions.items.map((a, i) => (
                <li key={a.title}>
                  <GlassCard tone={ev.tone} second={i % 2 ? 'teal' : 'coral'} className="h-full">
                    <span className={`text-sm font-bold tabular-nums ${tone.text}`}>{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="heading-lg mt-4">{a.title}</h3>
                    <p className="mt-2 text-ink-soft">{a.body}</p>
                  </GlassCard>
                </li>
              ))}
            </ol>
            {ev.toolkit && (
              <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3">
                {ev.toolkit.map((t) => (
                  <a
                    key={t.href}
                    href={t.href}
                    {...(external(t.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="lift group flex items-center justify-between gap-4 rounded-2xl bg-ink px-6 py-5 text-white"
                  >
                    <span>
                      <span className="block font-bold">{t.label}</span>
                      <span className="mt-1 block text-sm text-white/60">{t.note}</span>
                    </span>
                    {external(t.href) ? <ArrowUpRight className="size-5 shrink-0 text-white/60 transition group-hover:text-white" /> : <span aria-hidden="true">→</span>}
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Why */}
      <section aria-labelledby="why-h" className="bg-mist py-24 md:py-28">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <HubHead eyebrow={ev.actions ? 'Why it matters' : 'About'} lines={ev.why.heading} tone={ev.tone} id="why-h" />
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-ink-soft">
              {ev.why.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {ev.learn && (
              <a href={ev.learn.href} className="mt-8 inline-flex items-center gap-2 font-bold text-red hover:text-ink">
                {ev.learn.label} <span aria-hidden="true">→</span>
              </a>
            )}
          </div>

          <div className="space-y-10">
            {ev.milestones && (
              <div>
                <h3 className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">Milestones</h3>
                <ol className="mt-5 border-l-2 border-ink/10">
                  {ev.milestones.map((m) => {
                    const inner = (
                      <>
                        <span className={`text-sm font-bold tabular-nums ${tone.text}`}>{m.date}</span>
                        <span className="mt-1 block font-semibold text-ink">{m.label}</span>
                      </>
                    );
                    return (
                      <li key={m.date + m.label} className="relative pb-6 pl-6 last:pb-0">
                        <span aria-hidden="true" className={`absolute top-1.5 -left-[7px] size-3 rounded-full ring-4 ring-mist ${tone.solid}`} />
                        {m.href ? (
                          <a href={m.href} className="group block rounded-xl hover:text-red">
                            {inner}
                            <span className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-red">
                              {m.href.startsWith('/media') ? 'See the photos' : m.href.startsWith('/events') ? 'About it' : 'Read more'} <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                            </span>
                          </a>
                        ) : (
                          inner
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}
            {ev.people && (
              <div>
                <h3 className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">{ev.people.heading}</h3>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ev.people.items.map((p) => (
                    <li key={p.name} className="rounded-2xl bg-white px-5 py-4 ring-1 ring-ink/8">
                      <span className="block font-bold">{p.name}</span>
                      <span className="mt-1 block text-sm text-ink-soft">{p.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {ev.supporters && (
              <div>
                <h3 className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">{ev.supporters.heading}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {ev.supporters.items.map((s) => (
                    <li key={s.name}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-bold ring-1 ring-ink/10 hover:ring-ink/30">
                        {s.name} <ArrowUpRight className="size-3.5 text-ink-soft" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Photos */}
      {albums.length > 0 && (
        <section aria-labelledby="ph-h" className="bg-paper py-24 md:py-28">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <HubHead eyebrow="Photos" lines={['From past', 'years']} tone={ev.tone} id="ph-h" />
              <Button href="/media/albums" variant="ghost">
                All albums
              </Button>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {albums.map((a) => (
                <li key={a.slug}>
                  <AlbumCard album={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* News */}
      {news.length > 0 && (
        <section aria-labelledby="nw-h" className="bg-mist py-24 md:py-28">
          <div className="container-x">
            <HubHead eyebrow="Read more" lines={['From the', 'archive']} tone={ev.tone} id="nw-h" />
            <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
              {news.map((n) => (
                <li key={n.slug}>
                  <a href={`/news/${n.slug}`} className="lift group flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-ink/8">
                    <span className="text-sm font-bold text-ink-soft">{n.date}</span>
                    <span className="heading-lg mt-2 group-hover:text-red">{n.title}</span>
                    <span className="mt-2 line-clamp-3 text-ink-soft">{n.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        title="Bring your organization in"
        body="Members are invited to GANSID’s roundtables and meetings, and join its global and regional advocacy."
        primary={{ label: 'Apply for membership', href: '/forms/membership' }}
        secondary={{ label: 'See the GANSID year', href: '/events' }}
      />
      <OriginalText route={`/events/${ev.slug}/`} />
    </>
  );
}
