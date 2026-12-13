import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import type { Block } from "@/content/disorder-explainers";
import { CountUp } from "@/components/motion/split-text";
import { ArrowUpRight } from "@/components/ui/icons";
import { Icon } from "./icon";
import { WhereGlobe } from "./where-globe";
import { BodyMap } from "./body-map";
import { InheritGenes } from "./inherit-genes";

type Tone = "paper" | "mist" | "dark";
type B<K extends Block["kind"]> = Extract<Block, { kind: K }>;

const BG: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  mist: "bg-mist text-ink",
  dark: "bg-navy-deep text-white",
};

/** Sections that sit on the dark band; the rest alternate white and mist. */
function isDark(b: Block) {
  return (
    b.kind === "where" ||
    b.kind === "body" ||
    (b.kind === "cards" && b.tone === "dark")
  );
}

export function tonesFor(blocks: Block[]): Tone[] {
  let light = 0;
  return blocks.map((b) =>
    isDark(b) ? "dark" : light++ % 2 === 0 ? "paper" : "mist",
  );
}

/** The visual version of a disorder page: one section per block. */
export function Explainer({ blocks }: { blocks: Block[] }) {
  const tones = tonesFor(blocks);
  return (
    <>
      {blocks.map((b, i) => (
        <Shell key={b.id} b={b} n={i + 1} tone={tones[i]}>
          <Render b={b} dark={tones[i] === "dark"} tone={tones[i]} />
        </Shell>
      ))}
    </>
  );
}

function Shell({
  b,
  n,
  tone,
  children,
}: {
  b: Block;
  n: number;
  tone: Tone;
  children: ReactNode;
}) {
  const dark = tone === "dark";
  const intro = "intro" in b ? b.intro : undefined;
  // Callouts and myths carry their own heading inside the panel.
  const own = b.kind === "callout" || b.kind === "myth";
  return (
    <section
      id={b.id}
      aria-labelledby={`${b.id}-h`}
      className={`relative scroll-mt-[calc(var(--header-h)+4rem)] overflow-hidden py-16 md:py-24 ${BG[tone]}`}
    >
      <div className="container-x">
        <header className={`reveal max-w-3xl ${own ? "sr-only" : ""}`}>
          <p className={`eyebrow ${dark ? "text-coral" : "text-red"}`}>
            {String(n).padStart(2, "0")} · {b.nav}
          </p>
          <h2 id={`${b.id}-h`} className="display-md mt-3">
            {b.title}
          </h2>
          {intro && (
            <p
              className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/80" : "text-ink-soft"}`}
            >
              {intro}
            </p>
          )}
        </header>
        <div className={own ? "" : "mt-10 md:mt-14"}>{children}</div>
      </div>
    </section>
  );
}

function Render({ b, dark, tone }: { b: Block; dark: boolean; tone: Tone }) {
  switch (b.kind) {
    case "flow":
      return <Flow b={b} />;
    case "where":
      return <WhereGlobe regions={b.regions} ranked={b.ranked} footnote={b.footnote} />;
    case "inherit":
      return <Inherit b={b} dark={dark} />;
    case "cards":
      return <Cards b={b} dark={dark} />;
    case "body":
      return <BodyMap spots={b.spots} aside={b.aside} />;
    case "steps":
      return <Steps b={b} dark={dark} tone={tone} />;
    case "treat":
      return <Treat b={b} dark={dark} />;
    case "myth":
      return <Myth b={b} dark={dark} />;
    case "spectrum":
      return <Spectrum b={b} />;
    case "stats":
      return <Stats b={b} dark={dark} />;
    case "compare":
      return <Compare b={b} dark={dark} />;
    case "timeline":
      return <Timeline b={b} dark={dark} />;
    case "callout":
      return <Callout b={b} />;
  }
}

/* ---------------------------------------------------------------- flow --- */

function Flow({ b }: { b: B<"flow"> }) {
  const cols = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" }[b.steps.length] ?? "lg:grid-cols-4";
  return (
    <ol className={`grid gap-0 lg:gap-6 ${cols}`}>
      {b.steps.map((s, i) => {
        const last = i === b.steps.length - 1;
        return (
          <li
            key={s.title}
            className="reveal relative grid grid-cols-[4rem_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0 lg:block lg:pb-0"
          >
            {/* connector: down on phones, across on desktop */}
            {!last && (
              <>
                <span
                  aria-hidden="true"
                  className="flow-line-y absolute top-16 bottom-0 left-8 w-0.5 -translate-x-1/2 lg:hidden"
                />
                <span
                  aria-hidden="true"
                  className="flow-line-x absolute top-8 right-[-1.5rem] left-20 hidden h-0.5 lg:block"
                />
              </>
            )}
            <span className="relative grid size-16 place-items-center rounded-2xl bg-red text-white shadow-[0_18px_40px_-18px_rgb(215_38_46/0.9)]">
              <Icon name={s.icon} className="size-7" />
              <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-ink text-[11px] font-bold text-white ring-2 ring-white">
                {i + 1}
              </span>
            </span>
            <div className="lg:mt-6">
              <h3 className="heading-lg">{s.title}</h3>
              {s.body && <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>}
              {s.split && (
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {s.split.map((x) => (
                    <div key={x.title} className="rounded-2xl bg-blush p-4">
                      <p className="font-bold text-crimson">{x.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{x.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------- inherit --- */

function Inherit({ b, dark }: { b: B<"inherit">; dark: boolean }) {
  const card = dark ? "glass-dark" : "glass";
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
      <InheritGenes carrier={b.carrier} affected={b.affected} />
      <div className="relative isolate grid gap-4">
        <span aria-hidden="true" className="absolute top-10 left-1/4 -z-10 size-56 rounded-full bg-teal/30 blur-3xl" />
        <span aria-hidden="true" className="absolute bottom-0 right-0 -z-10 size-48 rounded-full bg-red/25 blur-3xl" />
        <div className={`reveal rounded-3xl p-6 ${card}`}>
          <p className="eyebrow text-teal">{b.carrier}</p>
          <p className={`mt-3 leading-relaxed ${dark ? "text-white/85" : "text-ink-soft"}`}>{b.carrierNote}</p>
        </div>
        {b.types && (
          <div className={`reveal rounded-3xl p-6 ${card}`}>
            <p className="eyebrow text-red">Types</p>
            <ul className="mt-4 grid gap-3">
              {b.types.map((t) => (
                <li key={t.code} className="flex items-baseline gap-3">
                  <span className="min-w-[6.5rem] rounded-full bg-ink px-3 py-1 text-center text-sm font-bold text-white">
                    {t.code}
                  </span>
                  <span className="text-sm text-ink-soft">{t.body}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- cards --- */

function Cards({ b, dark }: { b: B<"cards">; dark: boolean }) {
  return (
    <div className="grid gap-10">
      {b.groups.map((g, gi) => {
        const rich = g.items.every((x) => x.body);
        const glyph = g.items.every((x) => x.tag && x.tag.length <= 2);
        return (
          <div key={gi}>
            {g.label && (
              <h3 className={`eyebrow mb-4 ${dark ? "text-white/60" : "text-ink-soft"}`}>{g.label}</h3>
            )}
            <ul
              className={`grid gap-3 ${
                glyph
                  ? "sm:grid-cols-2"
                  : rich
                    ? "sm:grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
              }`}
            >
              {g.items.map((it) => (
                <li
                  key={it.title}
                  className={`reveal group relative overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 ${
                    rich ? "p-6" : "flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-center"
                  } ${
                    dark
                      ? "bg-white/6 ring-1 ring-white/10 hover:bg-white/10"
                      : "bg-white ring-1 ring-ink/8 hover:shadow-[0_30px_60px_-40px_rgb(26_60_110/0.5)]"
                  }`}
                >
                  {glyph && (
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 right-8 -translate-y-1/2 text-[8rem] leading-none font-bold [font-family:var(--font-display)] ${dark ? "text-white/8" : "text-red/12"}`}
                    >
                      {it.tag}
                    </span>
                  )}
                  <span
                    className={`grid shrink-0 place-items-center rounded-2xl ${rich ? "size-12" : "size-10"} ${
                      dark ? "bg-coral/15 text-coral" : "bg-blush text-red"
                    } transition group-hover:scale-110`}
                  >
                    <Icon name={it.icon} className={rich ? "size-6" : "size-5"} />
                  </span>
                  <div className={rich ? "relative mt-5" : "min-w-0"}>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className={rich ? "heading-lg" : "text-sm leading-snug font-semibold"}>{it.title}</h4>
                      {it.tag && !glyph && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${
                            dark ? "bg-coral text-white" : "bg-ink text-white"
                          }`}
                        >
                          {it.tag}
                        </span>
                      )}
                    </div>
                    {it.body && (
                      <p className={`leading-relaxed ${rich ? "mt-2" : "mt-0.5 text-xs"} ${dark ? "text-white/75" : "text-ink-soft"}`}>
                        {it.body}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------- steps --- */

function Steps({ b, dark, tone }: { b: B<"steps">; dark: boolean; tone: Tone }) {
  const ring = { paper: "ring-paper", mist: "ring-mist", dark: "ring-navy-deep" }[tone];
  const cols = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" }[b.items.length] ?? "lg:grid-cols-4";
  return (
    <>
      <ol className={`relative grid gap-4 ${cols}`}>
        <span
          aria-hidden="true"
          className={`absolute top-5 right-[10%] left-[10%] hidden h-px lg:block ${dark ? "bg-white/20" : "bg-ink/12"}`}
        />
        {b.items.map((s, i) => (
          <li key={s.title} className="reveal relative flex gap-4 lg:flex-col lg:items-center lg:text-center">
            <span
              className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${
                dark ? "bg-coral text-white" : "bg-ink text-white"
              } ring-8 ${ring}`}
            >
              {i + 1}
            </span>
            <div
              className={`flex-1 rounded-3xl p-5 lg:w-full ${dark ? "bg-white/6 ring-1 ring-white/10" : "bg-white ring-1 ring-ink/8"}`}
            >
              <Icon name={s.icon} className={`size-7 lg:mx-auto ${dark ? "text-coral" : "text-teal"}`} />
              <h3 className="mt-3 font-bold">{s.title}</h3>
              <p className={`mt-1 text-sm leading-relaxed ${dark ? "text-white/75" : "text-ink-soft"}`}>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
      {b.note && <p className="mt-6 text-sm text-ink-soft">{b.note}</p>}
    </>
  );
}

/* --------------------------------------------------------------- treat --- */

function Treat({ b, dark }: { b: B<"treat">; dark: boolean }) {
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {b.items.map((t) => {
          const star = !!t.tag && /cure/i.test(t.tag);
          return (
            <li
              key={t.title}
              className={`reveal group relative flex flex-col overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 ${
                star
                  ? "bg-ink text-white shadow-[0_30px_60px_-30px_rgb(27_20_22/0.8)]"
                  : dark
                    ? "bg-white/6 ring-1 ring-white/10"
                    : "bg-white ring-1 ring-ink/8 hover:shadow-[0_30px_60px_-40px_rgb(26_60_110/0.5)]"
              }`}
            >
              {star && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-red/40 blur-3xl"
                />
              )}
              <div className="relative flex items-start justify-between gap-3">
                <span
                  className={`grid size-12 place-items-center rounded-2xl ${star ? "bg-red text-white" : "bg-teal-soft text-teal"} transition group-hover:rotate-[-6deg]`}
                >
                  <Icon name={t.icon} className="size-6" />
                </span>
                {t.tag && (
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ${
                      star ? "bg-red text-white" : "bg-mist text-ink"
                    }`}
                  >
                    {t.tag}
                  </span>
                )}
              </div>
              <h3 className="heading-lg relative mt-5">{t.title}</h3>
              <p className={`relative mt-2 leading-relaxed ${star ? "text-white/80" : dark ? "text-white/75" : "text-ink-soft"}`}>
                {t.body}
              </p>
            </li>
          );
        })}
      </ul>
      {b.note && (
        <div className="reveal mt-6 flex flex-col gap-3 rounded-3xl bg-teal-soft p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-ink">{b.note.text}</p>
          {b.note.href && (
            <a
              href={b.note.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy"
            >
              {b.note.label}
              <ArrowUpRight />
            </a>
          )}
        </div>
      )}
    </>
  );
}

/* ---------------------------------------------------------------- myth --- */

function Myth({ b }: { b: B<"myth">; dark: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="reveal relative overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-ink/8 md:p-10">
        <p className="eyebrow flex items-center gap-2 text-ink-soft">
          <span className="grid size-7 place-items-center rounded-full bg-ink/10">
            <X aria-hidden="true" className="size-4" />
          </span>
          Myth
        </p>
        <p className="myth-strike mt-6 text-2xl leading-snug font-semibold text-ink-soft md:text-3xl">
          <span>{b.myth}</span>
        </p>
      </div>
      <div className="reveal relative isolate">
      <span aria-hidden="true" className="absolute top-4 left-[15%] -z-10 size-64 rounded-full bg-red opacity-70 blur-2xl" />
      <span aria-hidden="true" className="absolute right-[10%] bottom-0 -z-10 size-52 rounded-full bg-coral opacity-60 blur-2xl" />
      <div className="glass h-full overflow-hidden rounded-[2rem] p-8 text-ink md:p-10">
        <p className="eyebrow flex items-center gap-2 text-red">
          <span className="grid size-7 place-items-center rounded-full bg-red text-white">
            <Check aria-hidden="true" className="size-4" />
          </span>
          Fact
        </p>
        <p className="mt-6 text-2xl leading-snug font-semibold md:text-3xl">{b.fact}</p>
      </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ spectrum --- */

const LEVEL = {
  red: { bar: "bg-red", chip: "bg-red text-white", dot: "bg-red" },
  coral: { bar: "bg-coral", chip: "bg-coral text-white", dot: "bg-coral" },
  teal: { bar: "bg-teal", chip: "bg-teal text-white", dot: "bg-teal" },
} as const;

function Spectrum({ b }: { b: B<"spectrum"> }) {
  return (
    <div>
      <div
        aria-hidden="true"
        className="grow-x mb-6 hidden h-2 rounded-full bg-[linear-gradient(90deg,var(--color-red),var(--color-coral),var(--color-teal))] md:block"
      />
      <ol className="grid gap-4 md:grid-cols-3">
        {b.levels.map((l) => (
          <li key={l.label} className="reveal flex flex-col rounded-3xl bg-white p-6 ring-1 ring-ink/8">
            <span className={`h-1.5 w-12 rounded-full md:hidden ${LEVEL[l.tone].bar}`} />
            <span className={`mt-4 w-fit rounded-full px-3 py-1 text-xs font-bold tracking-wide md:mt-0 ${LEVEL[l.tone].chip}`}>
              {l.label}
            </span>
            <h3 className="heading-lg mt-4">{l.summary}</h3>
            <ul className="mt-4 grid gap-2.5">
              {l.items.map((x) => (
                <li key={x} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                  <span className={`mt-2 size-1.5 shrink-0 rounded-full ${LEVEL[l.tone].dot}`} />
                  {x}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* --------------------------------------------------------------- stats --- */

function Ring({ pct, dark }: { pct: number; dark: boolean }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
      <circle cx="60" cy="60" r={r} fill="none" strokeWidth="9" className={dark ? "stroke-white/10" : "stroke-ink/8"} />
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        strokeWidth="9"
        strokeLinecap="round"
        className="ring-draw stroke-red"
        style={{ strokeDasharray: c, ["--ring-c" as string]: c, strokeDashoffset: c * (1 - pct / 100) }}
      />
    </svg>
  );
}

function Stats({ b, dark }: { b: B<"stats">; dark: boolean }) {
  const cols = b.items.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <>
      <ul className={`grid gap-4 ${cols}`}>
        {b.items.map((s) => (
          <li
            key={s.label}
            className={`reveal flex items-center gap-6 rounded-3xl p-6 md:flex-col md:items-start md:p-8 ${
              dark ? "bg-white/6 ring-1 ring-white/10" : "bg-white ring-1 ring-ink/8"
            }`}
          >
            {s.pct != null ? (
              <span className="relative grid size-32 shrink-0 place-items-center">
                <Ring pct={s.pct} dark={dark} />
                <span className="text-3xl font-bold [font-family:var(--font-display)]">
                  <CountUp value={s.value} />
                </span>
              </span>
            ) : (
              <span className="flex shrink-0 flex-col gap-4">
                {s.icon && (
                  <span className="grid size-12 place-items-center rounded-2xl bg-blush text-red">
                    <Icon name={s.icon} />
                  </span>
                )}
                <span className="text-5xl leading-none font-bold [font-family:var(--font-display)] md:text-6xl">
                  <CountUp value={s.value} />
                </span>
              </span>
            )}
            <p className={`leading-relaxed ${dark ? "text-white/80" : "text-ink-soft"}`}>{s.label}</p>
          </li>
        ))}
      </ul>
      {b.note && (
        <p className="reveal mt-6 rounded-3xl bg-blush p-5 text-sm leading-relaxed text-ink">{b.note}</p>
      )}
    </>
  );
}

/* ------------------------------------------------------------- compare --- */

function Compare({ b, dark }: { b: B<"compare">; dark: boolean }) {
  return (
    <div className={`reveal rounded-[2rem] p-6 md:p-10 ${dark ? "bg-white/6" : "bg-white ring-1 ring-ink/8"}`}>
      <ul className="grid gap-8">
        {b.bars.map((x) => (
          <li key={x.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-bold">{x.label}</p>
              <p className={`text-sm font-semibold ${x.tone === "red" ? "text-red" : "text-ink-soft"}`}>{x.value}</p>
            </div>
            <div className="mt-3 h-5 overflow-hidden rounded-full bg-mist">
              <div
                className={`grow-x h-full rounded-full ${x.tone === "red" ? "bg-red" : "bg-ink/25"}`}
                style={{ width: `${x.width}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      {b.note && <p className="mt-6 text-sm text-ink-soft">{b.note}</p>}
    </div>
  );
}

/* ------------------------------------------------------------ timeline --- */

function Timeline({ b, dark }: { b: B<"timeline">; dark: boolean }) {
  const ticks = Array.from({ length: Math.floor(b.max / 10) + 1 }, (_, i) => i * 10);
  const last = Math.max(...b.marks.map((m) => m.at));
  return (
    <div className={`reveal rounded-[2rem] p-6 md:p-10 ${dark ? "bg-white/6" : "bg-white ring-1 ring-ink/8"}`}>
      <p className="eyebrow mb-5 text-ink-soft">{b.unit}</p>
      <div className="relative mx-2 mb-10">
        <div className="h-2 rounded-full bg-mist" />
        <div
          className="grow-x absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,var(--color-coral),var(--color-red))]"
          style={{ width: `${(last / b.max) * 100}%` }}
        />
        {b.marks.map((m, i) => (
          <span
            key={m.label}
            className="absolute top-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-red text-xs font-bold text-white ring-4 ring-white"
            style={{ left: `${(m.at / b.max) * 100}%` }}
          >
            {i + 1}
          </span>
        ))}
        {ticks.map((t) => (
          <span
            key={t}
            className="absolute top-6 -translate-x-1/2 text-xs text-ink-soft tabular-nums"
            style={{ left: `${(t / b.max) * 100}%` }}
          >
            {t}
          </span>
        ))}
      </div>
      <ol className="mt-12 grid gap-4 sm:grid-cols-2">
        {b.marks.map((m, i) => (
          <li key={m.label} className="flex gap-4 rounded-2xl bg-mist p-5">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-red text-xs font-bold text-white">
              {i + 1}
            </span>
            <div>
              <p className="heading-lg">{m.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{m.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------- callout --- */

const CALLOUT = {
  navy: "bg-navy text-white",
  red: "bg-red text-white",
  teal: "bg-teal text-white",
} as const;

function Callout({ b }: { b: B<"callout"> }) {
  return (
    <div className={`reveal relative isolate overflow-hidden rounded-[2rem] p-8 md:p-14 ${CALLOUT[b.tone]}`}>
      <Icon name={b.icon} className="absolute -right-8 -bottom-10 -z-10 size-64 text-white/8" />
      <p className="eyebrow text-white/70">{b.nav}</p>
      <p aria-hidden="true" className="display-md mt-3 max-w-3xl">
        {b.title}
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {b.body.map((p) => (
          <p key={p.slice(0, 24)} className="text-lg leading-relaxed text-white/85">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
