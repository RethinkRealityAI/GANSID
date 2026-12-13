import type { Metadata } from "next";
import Link from "next/link";
import { explainers } from "@/content/disorder-explainers";
import { disorderFamilies, disorders } from "@/content/disorders";
import { SplitText } from "@/components/motion/split-text";
import { LogoMark } from "@/components/ui/logo-mark";
import { ArrowRight } from "@/components/ui/icons";
import { CellSpecimen } from "@/components/three/cell-specimen";

export const metadata: Metadata = {
  title: "Inherited blood disorders",
  description:
    "Sickle cell disease, thalassemia, pyruvate kinase deficiency, hemophilia, aplastic anemia and Fanconi anemia: what they are and how they are treated.",
};

/** Each card is liquid glass; the disorder's colour glows through from behind. */
const TONE = {
  red: { glow: "bg-red", text: "text-red", mark: "#d7262e" },
  navy: { glow: "bg-navy", text: "text-navy", mark: "#1a3c6e" },
  teal: { glow: "bg-teal", text: "text-teal", mark: "#0089b6" },
  coral: { glow: "bg-[#c9502f]", text: "text-[#c9502f]", mark: "#c9502f" },
} as const;

export default function DisordersPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-mist pt-[calc(var(--header-h)+3rem)] pb-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(40%_50%_at_85%_20%,rgb(0_137_182/0.14),transparent),radial-gradient(35%_45%_at_10%_90%,rgb(224_106_80/0.16),transparent)]"
        />
        <LogoMark className="pointer-events-none absolute -top-20 -right-20 -z-10 size-[30rem] opacity-[0.06]" />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>{" "}
            /{" "}
            <span className="font-semibold text-ink">
              Inherited blood disorders
            </span>
          </nav>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div>
              <p className="eyebrow text-teal">The disorders we serve</p>
              <SplitText
                as="h1"
                className="display-xl mt-4 max-w-5xl"
                lines={[
                  { text: "Mostly rare." },
                  { text: "Majorly neglected.", className: "text-red" },
                ]}
              />
              <p className="lede mt-6 text-ink-soft">
                GANSID identifies common purposes among inherited blood
                disorders and encourages disease-specific and cross-disease
                advocacy to meet the needs of people living with them, no matter
                where they live in the world.
              </p>
            </div>
            <CellSpecimen
              tone="light"
              items={disorders.map((d) => ({
                ...d.specimen,
                name: d.specimen.chip,
              }))}
            />
          </div>
        </div>
      </section>
      <section className="bg-mist pb-24">
        <div className="container-x space-y-12">
          {disorderFamilies.map((fam) => {
            const list = disorders.filter((d) => d.family === fam);
            return (
              <div key={fam} className="reveal">
                <h2 className="eyebrow text-ink-soft">{fam}</h2>
                <ul
                  className={`mt-4 grid gap-4 ${list.length > 1 ? "md:grid-cols-2" : ""}`}
                >
                  {list.map((d) => (
                    <li key={d.slug} className="relative isolate">
                      <span
                        aria-hidden="true"
                        className={`absolute top-6 left-[12%] -z-10 size-64 rounded-full opacity-75 blur-2xl ${TONE[d.tone].glow}`}
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute right-[8%] bottom-4 -z-10 size-52 rounded-full opacity-55 blur-2xl ${TONE[d.tone].glow}`}
                      />
                      <Link
                        href={`/disorders/${d.slug}`}
                        className="glass sheen group relative isolate flex h-full min-h-64 flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-8 text-ink transition duration-500 hover:-translate-y-1"
                      >
                        <LogoMark
                          mono={TONE[d.tone].mark}
                          className="absolute -right-12 -bottom-12 -z-10 size-56 opacity-10 transition-transform duration-700 group-hover:rotate-45"
                        />
                        <span className="display-md">
                          {d.name}
                          {d.short && (
                            <span className={`ml-2 text-[0.5em] ${TONE[d.tone].text}`}>
                              {d.short}
                            </span>
                          )}
                        </span>
                        {d.facts[0] && (
                          <span className="mt-6 flex items-baseline gap-3">
                            <span
                              className={`text-4xl leading-none font-bold [font-family:var(--font-display)] ${TONE[d.tone].text}`}
                            >
                              {d.facts[0].value}
                            </span>
                            <span className="text-sm text-ink-soft">
                              {d.facts[0].label}
                            </span>
                          </span>
                        )}
                        <span className="mt-5 flex flex-wrap gap-1.5" aria-label="On this page">
                          {(explainers[d.slug] ?? []).slice(0, 5).map((b) => (
                            <span
                              key={b.id}
                              className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ink-soft ring-1 ring-ink/8"
                            >
                              {b.nav}
                            </span>
                          ))}
                        </span>
                        <span className="mt-6 flex items-end justify-between gap-6">
                          <span className="max-w-xl text-ink-soft">
                            {d.summary}
                          </span>
                          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform group-hover:translate-x-1">
                            <ArrowRight className="size-5" />
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
