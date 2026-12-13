import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { SplitText } from '@/components/motion/split-text';
import { ContactRouter } from '@/components/contact/contact-router';
import { HubIconGlyph, Wash } from '@/components/page/blocks';
import { LogoMark } from '@/components/ui/logo-mark';
import { contact } from '@/content/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with GANSID: general questions, membership, media and member news, and Congress exhibition and press.',
};

/** Addresses are the ones the current site publishes for each purpose. */
const topics = [
  { id: 'general', label: 'A general question', icon: 'MessageCircle', to: contact.email, note: 'For anything about GANSID and its work.' },
  {
    id: 'member',
    label: 'Membership or affiliation',
    icon: 'BadgeCheck',
    to: contact.email,
    note: 'Ready to join? The application form is quickest.',
    alt: { label: 'Apply for membership', href: '/forms/membership' },
  },
  { id: 'media', label: 'Media or member news', icon: 'Newspaper', to: 'media@inheritedblooddisorders.world', note: 'Share members’ events, clinical trial work, and advocacy and policy initiatives.' },
  { id: 'congress', label: 'Congress exhibition, sponsorship or press', icon: 'Building2', to: 'lanre@inheritedblooddisorders.world', note: 'Booth and VIP suite pricing, sponsorship, and press registration.' },
  {
    id: 'org',
    label: 'Connecting with other organizations',
    icon: 'Users',
    to: contact.email,
    note: 'Patient organizations can also talk to peers directly in the WhatsApp forum.',
    alt: { label: 'See the WhatsApp forums', href: '/get-involved#whatsapp' },
  },
];

export default function ContactPage() {
  return (
    <>
      <section aria-labelledby="contact-h" className="relative isolate overflow-hidden bg-mist pt-[calc(var(--header-h)+3rem)] pb-24 md:pb-32">
        <Wash />
        <LogoMark className="pointer-events-none absolute -top-24 -left-24 -z-10 size-[28rem] opacity-[0.05]" />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-ink-soft">
            <a href="/" className="hover:text-ink">
              Home
            </a>{' '}
            / <span className="font-semibold text-ink">Contact</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow text-red">Contact us</p>
              <SplitText as="h1" className="display-lg mt-4" lines={[{ text: 'Let’s talk' }, { text: 'about it', className: 'text-red' }]} />
              <span id="contact-h" className="sr-only">
                Contact GANSID
              </span>
              <p className="lede fade-up mt-6 text-ink-soft">
                GANSID brings together the inherited blood disorders community. Tell us what your message is about and it will go to the right
                people.
              </p>
            </div>
          </div>
          <div className="mt-14">
            <ContactRouter topics={topics} />
          </div>
        </div>
      </section>

      <section aria-labelledby="find-h" className="bg-paper py-20">
        <div className="container-x grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-navy p-7 text-white md:col-span-1">
            <span aria-hidden="true" className="absolute -right-10 -bottom-10 -z-10 size-48 rounded-full bg-teal/40 blur-3xl" />
            <HubIconGlyph name="MapPin" className="size-6 text-teal-soft" />
            <h2 id="find-h" className="heading-lg mt-4">
              Mailing address
            </h2>
            <address className="mt-2 text-white/80 not-italic">
              {contact.address.split(', ').slice(0, 2).join(', ')}
              <br />
              {contact.address.split(', ').slice(2).join(', ')}
            </address>
          </div>
          <div className="rounded-[1.75rem] bg-mist p-7">
            <HubIconGlyph name="Mail" className="size-6 text-red" />
            <h2 className="heading-lg mt-4">Email</h2>
            <a href={`mailto:${contact.email}`} className="mt-2 block font-semibold break-all text-ink-soft hover:text-ink">
              {contact.email}
            </a>
          </div>
          <div className="rounded-[1.75rem] bg-mist p-7">
            <HubIconGlyph name="Globe" className="size-6 text-teal" />
            <h2 className="heading-lg mt-4">Follow along</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {contact.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold ring-1 ring-ink/8 hover:ring-ink/30">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <OriginalText route="/contact/" />
    </>
  );
}
