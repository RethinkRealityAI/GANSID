import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { SplitText } from '@/components/motion/split-text';
import { NewsBrowser } from '@/components/news/news-browser';
import { CtaBand, Wash } from '@/components/page/blocks';
import { ArrowRight } from '@/components/ui/icons';
import { news } from '@/content/news';

export const metadata: Metadata = {
  title: 'News & stories',
  description: 'Advocacy wins, treatment news, clinician stories and campaign toolkits from GANSID and its network.',
};

const featured = news.find((n) => n.slug === 'global-sickle-cell-disease-registry')!;

export default function NewsPage() {
  return (
    <>
      <section aria-labelledby="news-h" className="relative isolate overflow-hidden bg-paper pt-[calc(var(--header-h)+3rem)] pb-16">
        <Wash />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-ink-soft">
            <a href="/" className="hover:text-ink">Home</a> / <span aria-current="page" className="font-semibold text-ink">News</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
            <div>
              <p className="eyebrow text-red">Newsroom</p>
              <SplitText as="h1" className="display-lg mt-4" lines={[{ text: 'News &' }, { text: 'stories', className: 'text-red' }]} />
              <span id="news-h" className="sr-only">News and stories</span>
              <p className="lede fade-up mt-6 text-ink-soft">
                Advocacy wins, treatment news, the clinicians behind the care, and toolkits for the days that matter.
              </p>
            </div>
            <a
              href={`/news/${featured.slug}`}
              className="group fade-up grid grid-cols-1 overflow-hidden rounded-[2rem] bg-ink text-white sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            >
              <div className="relative aspect-[4/3] bg-navy sm:aspect-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={featured.image} alt="Participants at the registry meeting in Lagos" className="absolute inset-0 size-full object-cover text-transparent transition duration-500 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-col p-7 md:p-8">
                <p className="text-xs font-bold tracking-[0.14em] text-coral uppercase">Featured · {featured.date}</p>
                <h2 className="mt-3 text-2xl leading-tight font-semibold md:text-[1.75rem]">{featured.title}</h2>
                <p className="mt-3 text-white/70">{featured.summary}</p>
                <span className="mt-auto flex items-center gap-2 pt-6 font-bold">
                  Read the story <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section aria-label="All news" className="bg-paper pb-24">
        <div className="container-x">
          <NewsBrowser items={news.filter((n) => n.slug !== featured.slug)} />
        </div>
      </section>

      <CtaBand
        title="Get the news first"
        body="Sign up for GANSID’s newsletter for campaigns, programs and Congress updates."
        primary={{ label: 'Sign up', href: '/forms/newsletter' }}
        secondary={{ label: 'Share a story', href: '/programs/capacity-building#clinician-story' }}
      />
      <OriginalText route="/news/" />
    </>
  );
}
