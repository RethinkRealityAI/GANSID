import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { disorders } from "@/content/disorders";
import { loadDisorderBody } from "@/lib/disorder-content";
import { Toc } from "@/components/page/toc";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/ui/logo-mark";
import { ArrowRight, Plus } from "@/components/ui/icons";
import { CountUp } from "@/components/motion/split-text";
import { CellSpecimen } from "@/components/three/cell-specimen";
import { explainers } from "@/content/disorder-explainers";
import { Explainer } from "@/components/disorders/explainer";
import { ExplainerNav } from "@/components/disorders/explainer-nav";

const TONE = {
  red: { bg: "bg-red", line: "#f4a28c", mark: "#ffffff" },
  navy: { bg: "bg-navy", line: "#e06a50", mark: "#0089b6" },
  teal: { bg: "bg-teal", line: "#1a3c6e", mark: "#ffffff" },
  coral: { bg: "bg-[#c9502f]", line: "#1a3c6e", mark: "#ffffff" },
} as const;

export function generateStaticParams() {
  return disorders.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = disorders.find((x) => x.slug === slug);
  return d ? { title: d.name, description: d.summary } : {};
}

export default async function DisorderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = disorders.find((x) => x.slug === slug);
  if (!d) notFound();
  const body = loadDisorderBody(slug);
  const introHtml = body.introHtml;
  // Prefixed so the article's anchors never clash with the visual sections.
  const sections = body.sections.map((x) => ({ ...x, id: `article-${x.id}` }));
  const blocks = explainers[slug] ?? [];
  const t = TONE[d.tone];
  const others = disorders.filter((x) => x.slug !== slug);

  return (
    <>
      <section
        className={`relative isolate overflow-hidden ${t.bg} pt-[calc(var(--header-h)+3rem)] pb-16 text-white md:pb-20`}
      >
        <svg
          viewBox="0 0 600 300"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-3/4 w-full"
        >
          {[0, 1, 2, 3].map((k) => (
            <path
              key={k}
              d={`M-20 ${200 + k * 22} C 120 ${80 + k * 30}, 260 ${300 - k * 10}, 380 ${150 + k * 18} S 560 ${60 + k * 26}, 640 ${120 + k * 20}`}
              fill="none"
              stroke={t.line}
              strokeWidth={k === 0 ? 3 : 1.5}
              strokeOpacity={0.6 - k * 0.12}
            />
          ))}
        </svg>
        <LogoMark
          mono={t.mark}
          className="pointer-events-none absolute -top-10 -right-16 -z-10 size-80 opacity-20 md:size-[26rem]"
        />
        <div className="container-x">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/disorders" className="hover:text-white">
                  Inherited blood disorders
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-white">
                {d.name}
              </li>
            </ol>
          </nav>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div>
              <p className="glass-dark inline-flex rounded-full px-4 py-2 text-xs font-bold tracking-[0.14em] uppercase">
                {d.family}
              </p>
              <h1 className="display-xl mt-5 max-w-4xl">
                {d.name}
                {d.short && (
                  <span className="ml-3 align-top text-[0.4em] opacity-70">
                    ({d.short})
                  </span>
                )}
              </h1>
              <p className="lede mt-6 max-w-2xl text-white/85">{d.summary}</p>
            </div>
            <CellSpecimen items={[{ ...d.specimen, name: d.name }]} />
          </div>
          <ul
            className={`mt-14 grid gap-3 sm:grid-cols-2 ${d.facts.length > 2 ? "lg:grid-cols-3" : ""}`}
          >
            {d.facts.map((f, i) => (
              <li
                key={f.label}
                className="glass-dark fade-up rounded-3xl bg-ink/20 p-6 transition-transform duration-500 hover:-translate-y-1"
                style={{ [`--d` as string]: `${300 + i * 120}ms` }}
              >
                <p className="text-5xl leading-none font-bold [font-family:var(--font-display)]">
                  <CountUp value={f.value} />
                </p>
                <p className="mt-3 text-sm text-white/80">{f.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ExplainerNav
        items={[
          ...blocks.map((b) => ({ id: b.id, label: b.nav })),
          { id: "article", label: "Full article" },
        ]}
      />
      <Explainer blocks={blocks} />

      <section
        id="article"
        aria-labelledby="article-h"
        className="scroll-mt-[calc(var(--header-h)+4rem)] border-t border-ink/8 bg-paper py-16 md:py-24"
      >
        <div className="container-x">
          <details className="group rounded-[2rem] bg-mist open:bg-transparent">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[2rem] p-6 transition hover:bg-ink/[0.03] md:p-8 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="eyebrow text-red">Prefer to read?</span>
                <span id="article-h" className="display-md mt-2 block">
                  Read the full article
                </span>
                <span className="mt-2 block text-ink-soft">
                  Everything above, plus more detail, in one continuous read.
                </span>
              </span>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform group-open:rotate-45">
                <Plus className="size-5" />
              </span>
            </summary>
            <div className="mt-6 grid gap-12 px-0 pb-4 lg:grid-cols-[16rem_minmax(0,1fr)] md:px-2">
              <aside className="hidden lg:block">
                <div className="sticky top-[calc(var(--header-h)+5rem)]">
                  <Toc items={sections.map(({ id, title }) => ({ id, title }))} />
                </div>
              </aside>
              <article className="prose-gansid">
                {introHtml && (
                  <div dangerouslySetInnerHTML={{ __html: introHtml }} />
                )}
                {sections.map((s) => (
                  <section key={s.id} aria-labelledby={s.id}>
                    <h2 id={s.id}>{s.title}</h2>
                    <div
                      className="mt-4 space-y-[1.1em]"
                      dangerouslySetInnerHTML={{ __html: s.html }}
                    />
                  </section>
                ))}
              </article>
            </div>
          </details>
          <aside className="mt-8 rounded-3xl bg-mist p-6 text-sm text-ink-soft">
            <p>
              This page is general information, not medical advice. Please
              speak with a health care provider about diagnosis and treatment.
            </p>
            {d.sources && (
              <p className="mt-3">
                Sources:{" "}
                {d.sources.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && ", "}
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal underline underline-offset-4"
                    >
                      {s.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </aside>
        </div>
      </section>

      <section aria-labelledby="next-h" className="bg-mist py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="next-h" className="display-md">
              Other inherited blood disorders
            </h2>
            <Button href="/programs/clinical-trials" variant="dark">
              Current clinical trials
            </Button>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/disorders/${o.slug}`}
                  className="group flex h-full flex-col justify-between rounded-3xl bg-white p-6 ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgb(26_60_110/0.6)]"
                >
                  <span className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">
                    {o.family}
                  </span>
                  <span className="heading-lg mt-6 flex items-end justify-between gap-3">
                    {o.name}
                    <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <OriginalText route={`/disorders/${slug}/`} />
    </>
  );
}
