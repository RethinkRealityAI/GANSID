import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NewsCard } from '@/components/news/news-browser';
import { ArrowUpRight } from '@/components/ui/icons';
import { articles, newsBySlug, newsCategories, news } from '@/content/news';
import { loadArticle } from '@/lib/news-content';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = newsBySlug(slug);
  return a ? { title: a.title, description: a.summary } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = newsBySlug(slug);
  if (!a) notFound();
  const { html, lead, minutes } = loadArticle(slug);
  const cat = newsCategories.find((c) => c.id === a.category)!;
  const more = news.filter((n) => n.category === a.category && n.slug !== a.slug).slice(0, 3);
  const isStory = a.category === 'stories';

  return (
    <>
      <article aria-labelledby="art-h" className="bg-paper pt-[calc(var(--header-h)+3rem)] pb-20">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
            <a href="/" className="hover:text-ink">Home</a> / <a href="/news" className="hover:text-ink">News</a> /{' '}
            <span className="font-semibold text-ink">{cat.label}</span>
          </nav>
          <header className="mt-8 max-w-4xl">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-ink-soft">
              <span className="rounded-full bg-blush px-3 py-1 text-red">{cat.label}</span>
              <span>{a.date}</span>
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
            </p>
            <h1 id="art-h" className="display-md mt-5">
              {isStory ? (
                <>
                  <span className="block text-base font-bold tracking-[0.14em] text-navy uppercase [font-family:var(--font-sans)]">My Clinician Story</span>
                  {a.title}
                </>
              ) : (
                a.title
              )}
            </h1>
            <p className="lede mt-5 text-ink-soft">{a.summary}</p>
          </header>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="prose-gansid max-w-[44rem] min-w-0" dangerouslySetInnerHTML={{ __html: html }} />
            <aside className="space-y-5 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
              {lead && (
                <figure className="overflow-hidden rounded-3xl bg-white p-3 ring-1 ring-ink/8">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={lead.src} alt={lead.alt} className="max-h-80 w-full rounded-2xl object-contain text-transparent" />
                </figure>
              )}
              <div className="rounded-3xl bg-mist p-5 text-sm">
                {a.source && (
                  <a href={a.source} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 font-semibold text-ink hover:text-red">
                    Original post on the current site <ArrowUpRight className="size-4 shrink-0" />
                  </a>
                )}
                <a href="/news" className="mt-3 block font-semibold text-ink-soft hover:text-ink">
                  ← All news
                </a>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-h" className="bg-mist py-20">
          <div className="container-x">
            <h2 id="more-h" className="heading-xl">More {cat.label.toLowerCase()}</h2>
            <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((n) => (
                <li key={n.slug}>
                  <NewsCard n={n} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
