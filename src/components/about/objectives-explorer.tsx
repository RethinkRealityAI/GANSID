"use client";

import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "@/lib/hooks";
import { LogoMark } from "@/components/ui/logo-mark";

const TONES = [
  { bg: "bg-red", bar: "bg-red", mark: "#ffffff" },
  { bg: "bg-[#c2452f]", bar: "bg-coral", mark: "#ffffff" },
  { bg: "bg-navy", bar: "bg-navy", mark: "#0089b6" },
  { bg: "bg-teal", bar: "bg-teal", mark: "#ffffff" },
];
const DWELL = 6500;

/**
 * Seven objectives as a guided reader: a numbered index on the left, one
 * objective at a time on a large panel. It steps through by itself while in
 * view, until the visitor picks one.
 */
export function ObjectivesExplorer({
  items,
  labels,
}: {
  items: string[];
  labels: string[];
}) {
  const [i, setI] = useState(0);
  const [touched, setTouched] = useState(false);
  const [hover, setHover] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>("0px 0px -25% 0px", false);
  const reduced = useReducedMotion();
  const auto = !touched && !hover && inView && !reduced;

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setI((x) => (x + 1) % items.length), DWELL);
    return () => clearTimeout(id);
  }, [auto, i, items.length]);

  const pick = (k: number) => {
    setTouched(true);
    setI(k);
  };
  const t = TONES[i % TONES.length];

  return (
    <div
      ref={ref}
      className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <ol
        role="tablist"
        aria-label="Our objectives"
        aria-orientation="vertical"
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {labels.map((l, k) => {
          const on = k === i;
          return (
            <li key={l} className="shrink-0">
              <button
                type="button"
                role="tab"
                id={`obj-tab-${k}`}
                aria-selected={on}
                aria-controls="obj-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => pick(k)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                    e.preventDefault();
                    pick((k + 1) % labels.length);
                    (
                      e.currentTarget.closest("ol")?.querySelectorAll("button")[
                        (k + 1) % labels.length
                      ] as HTMLElement
                    )?.focus();
                  }
                  if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const j = (k - 1 + labels.length) % labels.length;
                    pick(j);
                    (
                      e.currentTarget.closest("ol")?.querySelectorAll("button")[
                        j
                      ] as HTMLElement
                    )?.focus();
                  }
                }}
                className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl px-4 py-3 text-left transition lg:py-4 ${
                  on
                    ? "bg-white shadow-[0_20px_40px_-28px_rgb(26_60_110/0.6)] ring-1 ring-ink/5"
                    : "hover:bg-white/60"
                }`}
              >
                <span
                  className={`text-3xl leading-none font-bold transition-colors [font-family:var(--font-display)] ${on ? "text-red" : "text-ink/25 group-hover:text-ink/45"}`}
                >
                  {String(k + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-semibold whitespace-nowrap lg:whitespace-normal ${on ? "text-ink" : "text-ink-soft"}`}
                >
                  {l}
                </span>
                {on && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-ink/5"
                  >
                    <span
                      key={`${i}-${auto}`}
                      className={`block h-full ${t.bar}`}
                      style={
                        auto
                          ? {
                              animation: `obj-progress ${DWELL}ms linear forwards`,
                            }
                          : { width: "100%" }
                      }
                    />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>

      <div
        id="obj-panel"
        role="tabpanel"
        aria-labelledby={`obj-tab-${i}`}
        className={`relative isolate flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[var(--radius-panel)] p-8 text-white transition-colors duration-700 md:p-12 lg:min-h-full ${t.bg}`}
      >
        <LogoMark
          mono={t.mark}
          className="pointer-events-none absolute -right-20 -bottom-20 -z-10 size-96 opacity-15 transition-transform duration-[1.4s]"
          style={{ transform: `rotate(${i * 40}deg)` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 right-6 -z-10 text-[12rem] leading-none font-bold text-white/10 [font-family:var(--font-display)] md:text-[16rem]"
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        <p className="eyebrow text-white/75">
          Objective {i + 1} of {items.length}
        </p>
        <p key={i} className="fade-up heading-xl mt-10 max-w-3xl">
          {items[i]}
        </p>
        <div className="mt-10 flex items-center gap-3">
          <button
            type="button"
            onClick={() => pick((i - 1 + items.length) % items.length)}
            className="glass-dark grid size-11 place-items-center rounded-full text-lg transition hover:bg-white/20"
            aria-label="Previous objective"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => pick((i + 1) % items.length)}
            className="glass-dark grid size-11 place-items-center rounded-full text-lg transition hover:bg-white/20"
            aria-label="Next objective"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
