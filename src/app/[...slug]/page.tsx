import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buttonClass } from '@/components/ui/button';
import { FORM_FOR_PATH, legacyCrumbs, legacyPage, legacyPages, renderLegacy } from '@/lib/legacy';

/**
 * Every page of the old site that has no designed page of its own, published
 * at its original address with its original wording.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return legacyPages().map((p) => ({ slug: p.path.replace(/^\//, '').split('/') }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = legacyPage(slug.join('/'));
  return p ? { title: p.title, description: p.meta_description || undefined } : {};
}

export default async function LegacyRoute({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const p = legacyPage(slug.map(decodeURIComponent).join('/'));
  if (!p) notFound();
  const html = renderLegacy(p);
  const crumbs = legacyCrumbs(p);
  const form = FORM_FOR_PATH[p.path];

  return (
    <article aria-labelledby="legacy-h" className="bg-paper pt-[calc(var(--header-h)+3rem)] pb-24">
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
          <a href="/" className="hover:text-ink">Home</a>
          {crumbs.map((c) => (
            <span key={c}> / {c}</span>
          ))}
        </nav>
        <h1 id="legacy-h" className="display-md mt-6 max-w-4xl">{p.h1 || p.title}</h1>
        {form && (
          <p className="mt-6">
            <a href={form} className={buttonClass('primary')}>Open the form</a>
          </p>
        )}
        <div className="prose-gansid legacy-body mt-10 max-w-[48rem]" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </article>
  );
}
