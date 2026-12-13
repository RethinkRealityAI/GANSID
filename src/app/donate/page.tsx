import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { ScrollWords } from '@/components/motion/split-text';
import { DonateCard } from '@/components/donate/donate-card';
import { Button } from '@/components/ui/button';
import { LogoMark } from '@/components/ui/logo-mark';
import { DarkBackdrop, HubHead, HubIconGlyph, TONE, Wash, type ToneName } from '@/components/page/blocks';
import { contact } from '@/content/site';

const PAY_URL = '/donate-today';

export const metadata: Metadata = {
  title: 'Donate',
  description:
    'Your donation raises awareness, builds the capacity of patient organizations and clinicians, advances research and data, and drives advocacy for people with inherited blood disorders.',
};

/** Source: /donate-today, "How your donation makes an impact". */
const impact: { icon: string; title: string; body: string; tone: ToneName }[] = [
  { icon: 'Megaphone', title: 'Raises awareness', body: 'Expands education and advocacy so inherited blood disorders are recognized as a global health priority.', tone: 'red' },
  { icon: 'GraduationCap', title: 'Builds capacity', body: 'Supports training, mentorship and resources for patient organizations and health care providers.', tone: 'coral' },
  { icon: 'Microscope', title: 'Advances research & data', body: 'Strengthens research initiatives and registries that inform better care and policy decisions.', tone: 'teal' },
  { icon: 'Scale', title: 'Drives advocacy', body: 'Amplifies patient voices and supports engagement with governments and global health agencies.', tone: 'navy' },
];

const gaps = ['Limited awareness', 'Delayed diagnosis', 'Unequal access to care'];

export default function DonatePage() {
  return (
    <>
      {/* Hero: the case on the left, the gift on the right */}
      <section id="give" className="relative isolate scroll-mt-0 overflow-hidden bg-mist pt-[calc(var(--header-h)+3rem)] pb-20 md:pb-28">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(45%_55%_at_90%_30%,rgb(215_38_46/0.16),transparent),radial-gradient(35%_45%_at_0%_100%,rgb(0_137_182/0.12),transparent)]" />
        <LogoMark className="pointer-events-none absolute -right-24 -bottom-24 -z-10 size-[30rem] opacity-[0.05]" />
        <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <nav aria-label="Breadcrumb" className="fade-up text-sm text-ink-soft">
              <a href="/" className="hover:text-ink">
                Home
              </a>{' '}
              / <span className="font-semibold text-ink">Donate</span>
            </nav>
            <p className="eyebrow mt-8 text-red">Donate today</p>
            <h1 className="display-lg mt-4">
              Your support can <span className="text-red">change lives</span>
            </h1>
            <p className="lede fade-up mt-6 max-w-xl text-ink-soft">
              Millions of people around the world live with inherited blood disorders. Your gift helps make sure that, wherever they are born,
              they have the chance to live healthier, fuller lives.
            </p>
            <ul className="fade-up mt-8 flex flex-wrap gap-2">
              {gaps.map((g) => (
                <li key={g} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-ink/8">
                  <span aria-hidden="true" className="size-2 rounded-full bg-red" />
                  {g}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-soft">…mean preventable complications still cost lives and strain families.</p>
          </div>
          <DonateCard payUrl={PAY_URL} />
        </div>
      </section>

      {/* Where it goes: a flow from the gift to four kinds of work */}
      <section aria-labelledby="impact-h" className="relative isolate overflow-hidden bg-paper py-24 md:py-32">
        <Wash />
        <div className="container-x">
          <HubHead eyebrow="How your donation makes an impact" lines={['One gift,', 'four kinds of work']} id="impact-h" center />
          <div className="relative mt-16">
            {/* the gift */}
            <div className="mx-auto grid size-24 place-items-center rounded-full bg-red text-white shadow-[0_0_0_12px_rgb(215_38_46/0.12),0_20px_50px_-20px_rgb(215_38_46/0.8)]">
              <HubIconGlyph name="HandHeart" className="size-10" />
            </div>
            {/* connectors */}
            <div aria-hidden="true" className="relative mx-auto hidden h-14 w-[calc(75%+1.5rem)] lg:block">
              <span className="flow-line-y absolute top-0 left-1/2 h-7 w-0.5 -translate-x-1/2" />
              <span className="flow-line-x absolute top-7 right-0 left-0 h-0.5" />
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="flow-line-y absolute top-7 h-7 w-0.5" style={{ left: `${(i / 3) * 100}%` }} />
              ))}
            </div>
            <span aria-hidden="true" className="flow-line-y mx-auto block h-10 w-0.5 lg:hidden" />
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {impact.map((x) => (
                <li key={x.title} className="reveal relative isolate">
                  <span aria-hidden="true" className={`absolute inset-6 -z-10 rounded-full blur-2xl ${TONE[x.tone].blob}`} />
                  <div className="glass sheen h-full rounded-[1.75rem] p-6 text-center">
                    <span className={`mx-auto grid size-14 place-items-center rounded-2xl ${TONE[x.tone].soft}`}>
                      <HubIconGlyph name={x.icon} className="size-7" />
                    </span>
                    <h3 className="heading-lg mt-5">{x.title}</h3>
                    <p className="mt-2 text-ink-soft">{x.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Every contribution matters */}
      <section aria-labelledby="matters-h" className="relative isolate overflow-hidden bg-[#0d0809] py-24 text-white md:py-32">
        <DarkBackdrop />
        <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <p className="eyebrow text-coral">Every contribution matters</p>
            <h2 id="matters-h" className="sr-only">
              Every contribution matters
            </h2>
            <ScrollWords
              text="Whether large or small, your donation directly supports programs that reduce suffering, prevent complications, and improve outcomes for individuals and families affected by inherited blood disorders worldwide."
              className="mt-6 text-3xl leading-tight font-semibold tracking-tight md:text-4xl"
            />
            <p className="lede mt-8 text-white/70">
              Join us in creating a future where no one is left behind because of where they live or the condition they are born with.
            </p>
            <div className="mt-10">
              <Button href="#give" variant="light">
                Make a gift
              </Button>
            </div>
          </div>
          <figure className="relative isolate aspect-[4/5] overflow-hidden rounded-[2rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/pf-women-backdrop.webp" alt="Women from the GANSID community at an event" className="absolute inset-0 -z-10 size-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          </figure>
        </div>
      </section>

      {/* Trust + other ways */}
      <section aria-labelledby="trust-h" className="relative isolate overflow-hidden bg-mist py-24">
        <Wash variant="b" />
        <div className="container-x grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="glass rounded-[1.75rem] p-7 lg:col-span-1">
            <p className="eyebrow text-teal">Who you’re giving to</p>
            <h2 id="trust-h" className="heading-xl mt-3">
              A registered charity
            </h2>
            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="font-bold">United States</dt>
                <dd className="text-ink-soft">Recognized as a 501(c)(3) charity on 16 November 2023</dd>
              </div>
              <div>
                <dt className="font-bold">Canada</dt>
                <dd className="text-ink-soft">Incorporated in Toronto on 30 June 2023</dd>
              </div>
              <div>
                <dt className="font-bold">Mailing address</dt>
                <dd className="text-ink-soft">{contact.address}</dd>
              </div>
            </dl>
          </div>
          {[
            { icon: 'Building2', title: 'Sponsor the Congress', body: 'Sponsorship, exhibition and VIP suites at the GANSID Congress.', href: '/congress', cta: 'See the Congress', tone: 'navy' as ToneName },
            { icon: 'Users', title: 'Give your time', body: 'Volunteer globally or in your region, or lead GANSID’s work as a Regional Lead.', href: '/get-involved#volunteer', cta: 'Volunteer', tone: 'coral' as ToneName },
          ].map((w) => (
            <a key={w.title} href={w.href} className="glass sheen group flex flex-col rounded-[1.75rem] p-7">
              <span className={`grid size-12 place-items-center rounded-2xl ${TONE[w.tone].soft}`}>
                <HubIconGlyph name={w.icon} className="size-6" />
              </span>
              <h3 className="heading-lg mt-6">{w.title}</h3>
              <p className="mt-2 flex-1 text-ink-soft">{w.body}</p>
              <span className={`mt-6 font-bold ${TONE[w.tone].text}`}>
                {w.cta} <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </section>
      <OriginalText route="/donate/" />
    </>
  );
}
