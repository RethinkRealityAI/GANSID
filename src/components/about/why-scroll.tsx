"use client";

import { useScrollProgress } from "@/lib/hooks";
import { LogoMark } from "@/components/ui/logo-mark";

/**
 * "The gap" turning into "the opportunity" as you scroll: one pinned panel
 * whose colour, heading and copy hand over halfway. On small screens and with
 * reduced motion the two panels simply stack (see the CSS fallback below).
 */
export function WhyScroll({
  gap,
  opportunity,
}: {
  gap: { title: string; body: string };
  opportunity: { title: string; body: string[] };
}) {
  const [ref, p] = useScrollProgress<HTMLDivElement>();
  const k = Math.min(1, Math.max(0, (p - 0.4) / 0.2)); // hand-over window
  const out = Math.max(0, 1 - k * 2);
  const inn = Math.max(0, k * 2 - 1);
  const panels = [
    { n: "01", title: gap.title, body: [gap.body], show: out },
    { n: "02", title: opportunity.title, body: opportunity.body, show: inn },
  ];

  return (
    <section aria-labelledby="why-h" className="bg-paper">
      <h2 id="why-h" className="sr-only">
        Why GANSID exists: the gap and the opportunity
      </h2>

      {/* Pinned version (large screens, motion allowed) */}
      <div
        ref={ref}
        aria-hidden="true"
        className="relative hidden h-[240vh] motion-safe:lg:block"
      >
        <div className="sticky top-0 flex h-[100svh] items-center py-[calc(var(--header-h)+1rem)]">
          <div className="container-x w-full">
            <div
              className="relative isolate grid min-h-[70svh] grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-16 overflow-hidden rounded-[var(--radius-panel)] p-16 text-white"
              style={{
                background: `color-mix(in oklab, #1b1416 ${100 - k * 100}%, #d7262e)`,
              }}
            >
              <LogoMark
                mono="#ffffff"
                className="absolute -right-24 -bottom-24 -z-10 size-[30rem] opacity-[0.12]"
                style={{ transform: `rotate(${p * 120}deg)` }}
              />
              <div className="relative min-h-[14rem]">
                <p className="eyebrow text-white/70">Why GANSID exists</p>
                {panels.map((x) => (
                  <p
                    key={x.n}
                    className="display-lg absolute inset-x-0 top-10"
                    style={{
                      opacity: x.show,
                      transform: `translateY(${(1 - x.show) * (x.n === "01" ? -30 : 30)}px)`,
                    }}
                  >
                    <span className="block text-[0.4em] text-white/60">
                      {x.n}
                    </span>
                    {x.title}
                  </p>
                ))}
                <div
                  className="absolute bottom-0 left-0 flex gap-2"
                  aria-hidden="true"
                >
                  {[0, 1].map((j) => (
                    <span
                      key={j}
                      className="h-1 w-14 overflow-hidden rounded-full bg-white/20"
                    >
                      <span
                        className="block h-full bg-white"
                        style={{
                          width: `${(j === 0 ? Math.min(1, p / 0.45) : k) * 100}%`,
                        }}
                      />
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative min-h-[20rem]">
                {panels.map((x) => (
                  <div
                    key={x.n}
                    className="absolute inset-0 flex flex-col justify-center gap-5"
                    style={{
                      opacity: x.show,
                      transform: `translateY(${(1 - x.show) * (x.n === "01" ? -24 : 24)}px)`,
                    }}
                  >
                    {x.body.map((b) => (
                      <p
                        key={b.slice(0, 24)}
                        className="text-xl leading-relaxed text-white/90"
                      >
                        {b}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stacked version: every screen gets the full text */}
      <div
        aria-hidden="true"
        className="container-x py-20 motion-safe:lg:hidden"
      >
        <p className="eyebrow text-red">Why GANSID exists</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {panels.map((x, i) => (
            <article
              key={x.n}
              className={`reveal relative isolate overflow-hidden rounded-[var(--radius-card)] p-8 text-white ${i ? "bg-red" : "bg-ink"}`}
            >
              <LogoMark
                mono="#ffffff"
                className="absolute -right-16 -bottom-16 -z-10 size-64 opacity-15"
              />
              <p className="text-sm font-bold text-white/60">{x.n}</p>
              <h3 className="display-md mt-2">{x.title}</h3>
              {x.body.map((b) => (
                <p
                  key={b.slice(0, 24)}
                  className="mt-5 text-lg leading-relaxed text-white/90"
                >
                  {b}
                </p>
              ))}
            </article>
          ))}
        </div>
      </div>
      {/* Screen readers get one copy of the text */}
      <div className="sr-only">
        {panels.map((x) => (
          <div key={x.n}>
            <h3>{x.title}</h3>
            {x.body.map((b) => (
              <p key={b.slice(0, 24)}>{b}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
