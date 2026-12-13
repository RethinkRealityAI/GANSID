import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ApplicationForm } from '@/components/forms/application-form';
import { SplitText } from '@/components/motion/split-text';
import { Checklist, TONE, Wash } from '@/components/page/blocks';
import { Button } from '@/components/ui/button';
import { formPages, getFormPage } from '@/content/forms';

export function generateStaticParams() {
  return formPages.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const f = getFormPage((await params).slug);
  return f ? { title: f.title.join(' ').replace(/^./, (c) => c.toUpperCase()), description: f.lede } : {};
}

/** One page per public form: what it's for, what to have ready, then the form itself. */
export default async function FormPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = getFormPage((await params).slug);
  if (!page) notFound();
  const tone = TONE[page.tone];

  return (
    <>
      <section aria-labelledby="form-h" className="relative isolate overflow-hidden bg-mist pt-[calc(var(--header-h)+3rem)] pb-14 md:pb-16">
        <Wash />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-ink-soft">
            <a href={page.parent.href} className="hover:text-ink">
              {page.parent.label}
            </a>{' '}
            / <span className="font-semibold text-ink">{page.name}</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div>
              <p className={`eyebrow ${tone.text}`}>{page.eyebrow}</p>
              <SplitText as="h1" className="display-xl mt-4" lines={[{ text: page.title[0] }, { text: page.title[1], className: tone.text }]} />
              <span id="form-h" className="sr-only">
                {page.title.join(' ')}
              </span>
              <p className="lede fade-up mt-6 max-w-2xl text-ink-soft">{page.lede}</p>
            </div>
            <dl className="fade-up grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {page.facts.map((f) => (
                <div key={f.label} className="glass flex items-baseline justify-between gap-4 rounded-2xl px-5 py-4 sm:block lg:flex">
                  <dt className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">{f.label}</dt>
                  <dd className="text-right font-bold sm:mt-1.5 sm:text-left lg:mt-0 lg:text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-label="Form" className="relative isolate bg-paper py-16 md:py-24">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] lg:gap-14">
          <aside className="space-y-8 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            {page.notes.map((n) => (
              <div key={n.title}>
                <h2 className="heading-lg">{n.title}</h2>
                <div className="mt-4">
                  <Checklist items={n.items} tone={page.tone} />
                </div>
              </div>
            ))}
            <div className="rounded-2xl bg-white px-5 py-4 text-sm text-ink-soft ring-1 ring-ink/8">
              Questions? Email{' '}
              <a href={`mailto:${page.contactEmail}`} className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-ink">
                {page.contactEmail}
              </a>
              .
            </div>
            {page.related && (
              <ul className="space-y-2">
                {page.related.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} className="inline-flex items-center gap-2 font-bold text-red hover:text-ink">
                      {r.label} <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </aside>

          {page.status === 'open' ? (
            <ApplicationForm form={page.form} title={page.name} fallbackEmail={page.contactEmail} />
          ) : (
            <div className="self-start rounded-[2rem] border-2 border-dashed border-ink/12 p-8 md:p-12">
              <p className={`eyebrow ${tone.text}`}>Closed</p>
              <h2 className="display-md mt-3">Not taking submissions right now</h2>
              <p className="mt-4 max-w-xl text-ink-soft">{page.closedNote}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/forms/newsletter" variant="dark">
                  Get the newsletter
                </Button>
                <Button href={page.parent.href} variant="ghost">
                  Back to {page.parent.label.toLowerCase()}
                </Button>
              </div>
              <details className="group mt-10 border-t border-ink/10 pt-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold [&::-webkit-details-marker]:hidden">
                  See the questions, to prepare for the next call
                  <span aria-hidden="true" className="grid size-8 place-items-center rounded-full ring-1 ring-ink/15 transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <ol className="mt-5 space-y-2 text-ink-soft">
                  {page.form.fields
                    .filter((f) => f.type !== 'note' && !f.showIf)
                    .map((f) =>
                      f.type === 'section' ? (
                        <li key={f.key} className="pt-3 text-xs font-bold tracking-[0.14em] text-ink uppercase">
                          {f.label}
                        </li>
                      ) : (
                        <li key={f.key} className="text-[0.95rem]">
                          {f.label}
                        </li>
                      ),
                    )}
                </ol>
              </details>
            </div>
          )}
        </div>
      </section>
      <OriginalText route={`/forms/${page.slug}/`} />
    </>
  );
}
