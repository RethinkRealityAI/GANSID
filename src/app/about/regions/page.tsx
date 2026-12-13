import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { SplitText } from '@/components/motion/split-text';
import { RegionExplorer } from '@/components/regions/region-explorer';
import { Button } from '@/components/ui/button';
import { Checklist, CtaBand, DarkBackdrop, GlassCard, HubHead, Wash } from '@/components/page/blocks';
import { regionsIntro } from '@/content/about';
import { dotMap } from '@/content/pages/regions-map';
import { firstFocus, regionalForum, regionDirectory } from '@/content/pages/regions';

export const metadata: Metadata = {
  title: 'Regional networks',
  description:
    'GANSID’s eight regional networks: who leads each region, recent activity, and how clinicians and patient organizations can connect.',
};

export default function RegionsPage() {
  return (
    <>
      <section aria-labelledby="regions-h" className="relative isolate overflow-hidden bg-paper pt-[calc(var(--header-h)+3rem)] pb-20 md:pb-28">
        <Wash />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-ink-soft">
            <a href="/" className="hover:text-ink">Home</a> / <a href="/about" className="hover:text-ink">About</a> /{' '}
            <span aria-current="page" className="font-semibold text-ink">Regional networks</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow text-red">Regional networks</p>
              <SplitText as="h1" className="display-lg mt-4" lines={[{ text: 'Eight regions,' }, { text: 'one network', className: 'text-red' }]} />
              <span id="regions-h" className="sr-only">Eight regions, one network</span>
              <p className="lede fade-up mt-6 text-ink-soft">{regionsIntro.body}</p>
            </div>
            <p className="fade-up text-ink-soft lg:pb-2">
              <span className="font-bold text-ink">Choose a region</span> on the map or in the list to see who leads it, what has happened there, and how to
              connect.
            </p>
          </div>
          <div className="mt-12">
            <RegionExplorer entries={regionDirectory} map={dotMap} />
          </div>
        </div>
      </section>

      {/* How the network works */}
      <section aria-labelledby="how-h" className="relative isolate overflow-hidden bg-navy-deep py-24 text-white md:py-32">
        <DarkBackdrop />
        <div className="container-x">
          <HubHead eyebrow="How it works" lines={['A lead in every', 'region, by design']} light tone="teal" id="how-h" />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <GlassCard dark tone="teal" second="navy">
              <p className="text-5xl font-bold text-teal [font-family:var(--font-display)]">8</p>
              <h3 className="heading-lg mt-4">Based on WHO regions</h3>
              <p className="mt-3 text-white/75">The same six WHO regions, with the Americas split into North, Central and South, and the Caribbean.</p>
            </GlassCard>
            <GlassCard dark tone="red" second="coral">
              <h3 className="heading-lg">Each Regional Lead is responsible for</h3>
              <div className="mt-5">
                <Checklist items={regionsIntro.leadDuties} tone="coral" light />
              </div>
            </GlassCard>
            <GlassCard dark tone="coral" second="teal">
              <h3 className="heading-lg">Where the work began</h3>
              <p className="mt-3 text-white/75">GANSID started its regional work in the areas of highest unmet need:</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {firstFocus.map((f) => (
                  <li key={f} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/15">
                    {f}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Regional Clinician Forum */}
      <section id="forum" aria-labelledby="forum-h" className="relative isolate scroll-mt-24 overflow-hidden bg-paper py-24 md:py-32">
        <Wash variant="b" />
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
          <div>
            <HubHead eyebrow="For health care providers" lines={['The Regional', 'Clinician Forum']} tone="navy" intro={regionalForum.what} id="forum-h" />
            <dl className="mt-8 space-y-4">
              <div>
                <dt className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">Objective</dt>
                <dd className="mt-1 text-ink">{regionalForum.objective}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">Who can join</dt>
                <dd className="mt-1 text-ink">{regionalForum.who}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={regionalForum.join}>Apply to join</Button>
              <Button href="/get-involved#whatsapp" variant="ghost">
                Community WhatsApp forums
              </Button>
            </div>
          </div>
          <GlassCard tone="navy" second="teal">
            <h3 className="heading-lg">What to expect</h3>
            <div className="mt-5">
              <Checklist items={regionalForum.expectations} tone="navy" />
            </div>
            <div className="mt-6 space-y-3 border-t border-ink/10 pt-5 text-sm text-ink-soft">
              <p>
                <span className="font-bold text-ink">How joining works.</span> Complete the form. The team reviews it and, if you meet the criteria, adds you to the
                WhatsApp group for your region.
              </p>
              <p>
                <span className="font-bold text-ink">Too many notifications?</span> Mute the group. You still receive every message, just without the alerts.
              </p>
              <p>Two warnings are followed by removal from the forum.</p>
            </div>
          </GlassCard>
        </div>
      </section>

      <CtaBand
        title="Help lead your region"
        body="Regional Leads are volunteers who set priorities with national patient organizations and bring GANSID’s programs to their region."
        primary={{ label: 'About the role', href: '/get-involved#volunteer' }}
        secondary={{ label: 'Meet the Board', href: '/about/board' }}
      />
      <OriginalText route="/about/regions/" />
    </>
  );
}
