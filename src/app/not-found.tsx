import type { Metadata } from 'next';
import { DarkBackdrop } from '@/components/page/blocks';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = { title: 'Page not found' };

const places = [
  { label: 'Inherited blood disorders', note: 'Sickle cell disease, thalassemia, hemophilia and more', href: '/disorders' },
  { label: 'Programs', note: 'Advocacy, capacity building, education, clinical trials', href: '/programs' },
  { label: 'Get involved', note: 'Membership, volunteering, the WhatsApp forum', href: '/get-involved' },
  { label: 'Resources', note: 'Videos, presentations and toolkits', href: '/resources' },
  { label: 'News', note: 'Advocacy, treatment news and stories', href: '/news' },
  { label: 'Congress', note: 'The annual GANSID Congress', href: '/congress' },
];

export default function NotFound() {
  return (
    <section aria-labelledby="nf-h" className="relative isolate min-h-[100svh] overflow-hidden bg-[#0d0809] pt-[calc(var(--header-h)+4rem)] pb-24 text-white">
      <DarkBackdrop />
      <span aria-hidden="true" className="pointer-events-none absolute right-[-4vw] bottom-[-6vw] -z-10 font-display text-[38vw] leading-none font-bold text-white/[0.04] select-none">
        404
      </span>
      <div className="container-x">
        <p className="eyebrow text-coral">Page not found</p>
        <h1 id="nf-h" className="display-xl mt-4 max-w-3xl">
          This page has <span className="text-coral">moved or gone</span>
        </h1>
        <p className="lede mt-6 max-w-2xl text-white/75">
          GANSID has a new website, so some old links point to pages that now live somewhere else. One of these should get you there.
        </p>
        <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p) => (
            <li key={p.href}>
              <a href={p.href} className="glass-dark group flex h-full items-center justify-between gap-4 rounded-2xl px-6 py-5 transition hover:bg-white/10">
                <span>
                  <span className="block font-bold">{p.label}</span>
                  <span className="mt-1 block text-sm text-white/60">{p.note}</span>
                </span>
                <span aria-hidden="true" className="text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-white">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/" variant="light">
            Go to the home page
          </Button>
          <Button href="/contact" variant="ghost-light">
            Tell us what you were looking for
          </Button>
        </div>
      </div>
    </section>
  );
}
