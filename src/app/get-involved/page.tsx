import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { PageHero } from '@/components/page/page-hero';
import { Button } from '@/components/ui/button';
import { AudiencePicker } from '@/components/involve/audience-picker';
import { JoinCompare } from '@/components/involve/join-compare';
import { CtaBand, DarkBackdrop, GlassCard, HubHead, HubIconGlyph, Wash } from '@/components/page/blocks';
import { whatsappQr } from '@/content/pages/whatsapp-qr';
import {
  affiliate,
  audiences,
  compare,
  forms,
  membership,
  partners,
  regionalLead,
  volunteerAreas,
} from '@/content/pages/involve';

export const metadata: Metadata = {
  title: 'Get involved',
  description:
    'Join GANSID as a member organization or affiliate, volunteer, mentor, join the WhatsApp forum, or support the network.',
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Get involved' }]}
        eyebrow="Get involved"
        title={['Find your place', 'in the network']}
        lede="Patient organizations, clinicians, partners and individuals all have a way in. Tell us who you are and we’ll show you where to start."
        photo="/photos/pf-group-stage.webp"
        photoAlt="Members of the GANSID community together on stage"
        card={{ tag: 'Membership', name: 'Free for patient organizations', note: 'With voting rights at the Annual General Meeting' }}
      >
        <Button href="#start">Find my way in</Button>
        <Button href={forms.membership} variant="ghost">
          Apply for membership
        </Button>
      </PageHero>

      {/* Chooser */}
      <section id="start" aria-labelledby="start-h" className="relative isolate scroll-mt-24 overflow-x-clip bg-paper py-24 md:py-28">
        <div className="container-x">
          <p className="eyebrow text-red">Start here</p>
          <h2 id="start-h" className="display-md mt-3 max-w-2xl">
            Which way in fits you?
          </h2>
          <div className="mt-10">
            <AudiencePicker audiences={audiences} />
          </div>
        </div>
      </section>

      {/* Member vs affiliate */}
      <section id="join" aria-labelledby="compare-h" className="relative isolate scroll-mt-24 overflow-hidden bg-mist py-24 md:py-32">
        <span id="membership" className="absolute top-0 scroll-mt-24" />
        <span id="affiliate" className="absolute top-0 scroll-mt-24" />
        <Wash variant="b" />
        <div className="container-x">
          <HubHead
            eyebrow="Membership or affiliation"
            lines={['Two ways to', 'join formally']}
            intro="Membership is for the patient organizations GANSID exists to serve. Affiliation is for the wider health care ecosystem that wants to collaborate with them."
            id="compare-h"
          />

          <div className="mt-12">
            <JoinCompare
              plans={[
                {
                  id: 'member',
                  tab: 'Primary membership',
                  eyebrow: 'Primary membership',
                  who: membership.who,
                  badge: membership.fee,
                  note: 'Members vote at the Annual General Meeting and help set GANSID’s direction.',
                  benefits: membership.benefits,
                  cta: { label: 'Apply for membership', href: forms.membership },
                },
                {
                  id: 'affiliate',
                  tab: 'Affiliate',
                  eyebrow: 'Affiliate',
                  who: affiliate.who,
                  note: affiliate.expect,
                  benefits: affiliate.benefits,
                  cta: { label: 'Be an affiliate', href: forms.affiliate },
                },
              ]}
              compare={compare}
            />
          </div>
        </div>
      </section>

      {/* Volunteer */}
      <section id="volunteer" aria-labelledby="vol-h" className="relative isolate scroll-mt-24 overflow-hidden bg-navy-deep py-24 text-white md:py-32">
        <DarkBackdrop />
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <HubHead
              eyebrow="Volunteer"
              lines={['Lend what', 'you’re good at']}
              light
              tone="coral"
              intro="Global and regional volunteer opportunities for individuals, groups and corporations. Wherever you live, you can help amplify the impact of the global inherited blood disorders community."
              id="vol-h"
            />
            <p className="mt-10 text-sm font-bold tracking-[0.14em] text-white/60 uppercase">Areas you can help with</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {volunteerAreas.map((a, i) => (
                <li
                  key={a}
                  className="reveal rounded-full bg-white/8 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/15"
                  style={{ animationRangeStart: `entry ${(i % 6) * 4}%` }}
                >
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={forms.volunteer} variant="light">
                Volunteer interest form
              </Button>
            </div>
            <p className="mt-4 text-sm text-white/55">You must be 18 or over. The form asks for your CV and areas of interest.</p>
          </div>

          {/* Role ticket */}
          <article aria-labelledby="lead-h" className="glass-dark relative self-start overflow-hidden rounded-[2rem]">
            <div className="flex items-center justify-between gap-4 border-b border-dashed border-white/20 p-6 md:p-8">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-coral uppercase">Open role</p>
                <h3 id="lead-h" className="display-md mt-1">
                  {regionalLead.title}
                </h3>
                <p className="text-sm text-white/65">{regionalLead.type}</p>
              </div>
              <span className="shrink-0 text-right">
                <span className="block text-4xl leading-none font-bold [font-family:var(--font-display)]">8</span>
                <span className="mt-1 block text-xs font-bold tracking-[0.14em] text-white/55 uppercase">Regions</span>
              </span>
            </div>
            <div className="p-6 md:p-8">
              <p className="text-white/80">{regionalLead.purpose}</p>
              <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {regionalLead.facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-1 gap-1 py-4 text-sm sm:grid-cols-[7rem_1fr] sm:gap-3">
                    <dt className="font-bold text-white/55">{f.label}</dt>
                    <dd className="text-white/85">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm text-white/65">
                One lead for each of GANSID’s eight regions.{' '}
                <a href="/about/regions" className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  See who leads each region now
                </a>
              </p>
              <a href={regionalLead.posting} className="mt-6 inline-flex items-center gap-2 font-bold text-coral hover:text-white">
                Read the full posting <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* WhatsApp */}
      <section id="whatsapp" aria-labelledby="wa-h" className="relative isolate scroll-mt-24 overflow-hidden bg-paper py-24 md:py-32">
        <Wash />
        <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <HubHead
            eyebrow="WhatsApp forum"
            lines={['Talk to organizations', 'like yours']}
            tone="teal"
            intro="GANSID’s WhatsApp forums support patient organizations serving the inherited blood disorders community. They aren’t meant for individual patients, caregivers or family members."
            id="wa-h"
          />
          <div className="relative isolate mx-auto w-full max-w-md">
            <span aria-hidden="true" className="absolute -top-8 -left-8 -z-10 size-56 rounded-full bg-[#25d366]/25 blur-3xl" />
            <span aria-hidden="true" className="absolute -right-6 -bottom-8 -z-10 size-48 rounded-full bg-teal/20 blur-3xl" />
            <div className="glass rounded-[2rem] p-4">
              {[
                { name: 'GANSID Global forum', note: 'For patient organizations worldwide', href: forms.whatsappGlobal, qr: whatsappQr.global },
                { name: 'African Region forum', note: 'For organizations in the African Region', href: forms.whatsappAfrica, qr: whatsappQr.africa },
              ].map((f) => (
                <div key={f.name} className="flex items-center gap-4 rounded-2xl p-3 transition hover:bg-white/70">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#25d366] text-white md:hidden">
                    <HubIconGlyph name="MessageCircle" className="size-6" />
                  </span>
                  {/* On a computer, scan with a phone instead of opening WhatsApp Web. */}
                  <span className="hidden shrink-0 rounded-xl bg-white p-2 shadow-sm ring-1 ring-ink/8 md:block">
                    <svg viewBox={f.qr.viewBox} className="size-24 text-ink" shapeRendering="crispEdges" role="img" aria-label={`QR code to join the ${f.name}`}>
                      <path d={f.qr.d} stroke="currentColor" fill="none" />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{f.name}</span>
                    <span className="block text-sm text-ink-soft">{f.note}</span>
                    <span className="mt-1 hidden text-xs text-ink-soft md:block">Scan with your phone’s camera, or</span>
                    <a href={f.href} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-bold text-white hover:bg-ink-2 md:mt-1 md:px-3 md:py-1 md:text-xs">
                      <span className="md:hidden">Join</span>
                      <span className="hidden md:inline">Open the invite link</span>
                      <span className="sr-only"> to the {f.name}</span>
                    </a>
                  </span>
                </div>
              ))}
              <a href={forms.whatsappRules} className="mt-2 block rounded-2xl bg-white/60 px-4 py-3 text-sm text-ink-soft hover:text-ink">
                Please read the forum expectations before joining →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter + partners */}
      <section id="newsletter" aria-labelledby="nl-h" className="scroll-mt-24 bg-mist py-24">
        <div className="container-x grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <GlassCard tone="teal" second="red">
            <p className="eyebrow text-teal">Newsletter</p>
            <h2 id="nl-h" className="display-md mt-3">
              Stay up to date
            </h2>
            <p className="mt-4 max-w-xl text-ink-soft">
              Updates on everything happening across the inherited blood disorders community.
            </p>
            <div className="mt-8">
              <Button href={forms.newsletter} variant="dark">
                Sign up for the newsletter
              </Button>
            </div>
          </GlassCard>
          <GlassCard tone="navy" second="coral">
            <span id="partners" className="block scroll-mt-32" />
            <p className="eyebrow text-navy">Strategic partners</p>
            <p className="mt-3 text-ink-soft">Organizations working with GANSID to strengthen the inherited blood disorders community.</p>
            <ul className="mt-6 space-y-3">
              {partners.map((p) => (
                <li key={p.name}>
                  <a href={p.href} className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 font-bold ring-1 ring-ink/6 hover:ring-ink/20">
                    {p.name}
                    <span aria-hidden="true" className="text-ink-soft">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </section>

      <CtaBand
        title="Can’t join right now?"
        body="A donation funds awareness, training, research and advocacy where resources for inherited blood disorders are scarcest."
        primary={{ label: 'Donate today', href: '/donate' }}
        secondary={{ label: 'Contact us', href: '/contact' }}
      />
      <OriginalText route="/get-involved/" />
    </>
  );
}
