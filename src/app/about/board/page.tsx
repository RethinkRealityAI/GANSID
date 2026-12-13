import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { SplitText } from '@/components/motion/split-text';
import { PeopleDeck } from '@/components/people/people-deck';
import { Button } from '@/components/ui/button';
import { DarkBackdrop } from '@/components/page/blocks';
import { board } from '@/content/pages/people';

export const metadata: Metadata = {
  title: 'Board of Directors',
  description: 'The GANSID Board of Directors, drawn from the network’s regions.',
};

const regionCount = new Set(board.map((b) => b.group)).size;

export default function BoardPage() {
  return (
    <>
    <section aria-labelledby="board-h" className="relative isolate overflow-hidden bg-navy-deep pt-[calc(var(--header-h)+3rem)] pb-24 text-white md:pb-32">
      <DarkBackdrop />
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="fade-up text-sm text-white/65">
          <a href="/" className="hover:text-white">Home</a> / <a href="/about" className="hover:text-white">About</a> /{' '}
          <span className="font-semibold text-white">Board of Directors</span>
        </nav>
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow text-coral">Governance</p>
            <SplitText as="h1" className="display-lg mt-4" lines={[{ text: 'Board of' }, { text: 'Directors', className: 'text-coral' }]} />
            <span id="board-h" className="sr-only">Board of Directors</span>
            <p className="lede fade-up mt-6 text-white/75">
              Clinicians, researchers and patient advocates from across GANSID’s regions. Filter by region, or choose a director to read their story.
            </p>
          </div>
          <dl className="glass-dark flex gap-8 rounded-3xl px-7 py-5">
            <div>
              <dt className="text-xs font-bold tracking-[0.14em] text-white/55 uppercase">Directors</dt>
              <dd className="text-4xl font-bold [font-family:var(--font-display)]">{board.length}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold tracking-[0.14em] text-white/55 uppercase">Regions</dt>
              <dd className="text-4xl font-bold [font-family:var(--font-display)]">{regionCount}</dd>
            </div>
          </dl>
        </div>
        <div className="mt-14">
          <PeopleDeck people={board} dark />
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          <Button href="/about/team" variant="light">Meet the team</Button>
          <Button href="/about/regions" variant="ghost-light">Our eight regions</Button>
        </div>
      </div>
    </section>
    <OriginalText route="/about/board/" tone="dark" />
    </>
  );
}
