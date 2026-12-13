"use client";

import { useEffect, useRef, useState } from "react";
import type { GeneStage, Slot } from "../three/gene-stage";

function Gene({ on, light }: { on: boolean; light?: boolean }) {
  return (
    <span
      className={`block h-9 w-3.5 rounded-full ${
        on ? (light ? "bg-white" : "bg-red") : "bg-[#aab6c9]"
      }`}
    />
  );
}

/**
 * Two carrier parents and the four ways their genes can combine. A 3D stage
 * flies one chromosome from each parent into each child in turn; the glass
 * cards and labels are plain HTML, so the diagram reads without WebGL too.
 */
export function InheritGenes({ carrier, affected }: { carrier: string; affected: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<GeneStage | null>(null);
  const [ready, setReady] = useState(false);
  const [lit, setLit] = useState(-1);

  const kids = [
    { a: false, b: false, label: "Neither", sub: "No changed gene", tone: "teal" },
    { a: true, b: false, label: carrier, sub: "One changed gene", tone: "coral" },
    { a: false, b: true, label: carrier, sub: "One changed gene", tone: "coral" },
    { a: true, b: true, label: affected, sub: "Two changed genes", tone: "red" },
  ] as const;

  useEffect(() => {
    const w = wrap.current;
    const c = canvas.current;
    if (!w || !c) return;
    let disposed = false;
    let ro: ResizeObserver | undefined;
    let io: IntersectionObserver | undefined;

    const measure = () => {
      const s = stage.current;
      if (!s) return;
      const box = c.getBoundingClientRect();
      const read = (sel: string): Slot[] =>
        [...w.querySelectorAll<HTMLElement>(sel)].map((el) => {
          const r = el.getBoundingClientRect();
          return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, h: r.height };
        });
      s.layout(box.width, box.height, read("[data-parent]"), read("[data-kid]"));
    };

    const first = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        first.disconnect();
        import("../three/gene-stage")
          .then(({ GeneStage }) => {
            if (disposed) return;
            try {
              const s = new GeneStage(c, matchMedia("(prefers-reduced-motion: reduce)").matches);
              s.onArrive = (k) => setLit(k);
              s.onReset = () => setLit(-1);
              stage.current = s;
              measure();
              ro = new ResizeObserver(measure);
              ro.observe(w);
              io = new IntersectionObserver(([x]) => (x.isIntersecting ? s.start() : s.stop()));
              io.observe(w);
              setReady(true);
            } catch {
              /* no WebGL: the CSS genes stay */
            }
          })
          .catch(() => {});
      },
      { rootMargin: "200px" },
    );
    first.observe(w);
    return () => {
      disposed = true;
      first.disconnect();
      ro?.disconnect();
      io?.disconnect();
      stage.current?.dispose();
      stage.current = null;
    };
  }, []);

  const GLOW = { teal: "bg-teal", coral: "bg-coral", red: "bg-red" } as const;

  return (
    <figure
      ref={wrap}
      className="reveal relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#fbf1f1,#f1f4f9)] p-5 ring-1 ring-ink/6 md:p-10"
    >
      {/* colour behind the glass */}
      <span aria-hidden="true" className="absolute -top-10 left-[15%] -z-10 size-72 rounded-full bg-red/25 blur-3xl" />
      <span aria-hidden="true" className="absolute -bottom-16 right-[10%] -z-10 size-80 rounded-full bg-teal/20 blur-3xl" />
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 size-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
      />

      <div className="mx-auto grid max-w-xl grid-cols-2 gap-3 md:gap-4">
        {[0, 1].map((i) => (
          <div key={i} className="glass flex flex-col items-center gap-2 rounded-3xl p-4 text-center">
            <div data-parent className="flex h-20 w-24 items-center justify-center md:h-24">
              <span className={`flex gap-1.5 transition-opacity ${ready ? "opacity-0" : ""}`} aria-hidden="true">
                <Gene on={i === 0} />
                <Gene on={i === 1} />
              </span>
            </div>
            <p className="text-sm font-bold">Parent</p>
            <p className="text-xs text-ink-soft">{carrier}</p>
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="my-5 flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.14em] text-ink-soft uppercase"
      >
        <span className="h-px w-10 bg-ink/15" />
        One gene from each parent
        <span className="h-px w-10 bg-ink/15" />
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kids.map((k, i) => (
          <li key={i} className="relative isolate">
            <span
              aria-hidden="true"
              className={`absolute inset-4 -z-10 rounded-full blur-2xl transition-opacity duration-700 ${GLOW[k.tone]} ${lit >= i || !ready ? "opacity-60" : "opacity-0"}`}
            />
            <div
              className={`glass flex h-full flex-col items-center gap-1.5 rounded-3xl p-4 text-center transition duration-500 ${
                lit === i ? "scale-[1.04] ring-2 ring-red/30" : ""
              }`}
            >
              <div data-kid className="flex h-16 w-20 items-center justify-center md:h-20">
                <span className={`flex gap-1.5 transition-opacity ${ready ? "opacity-0" : ""}`} aria-hidden="true">
                  <Gene on={k.a} />
                  <Gene on={k.b} />
                </span>
              </div>
              <p className={`text-sm leading-tight font-bold ${k.tone === "red" ? "text-red" : ""}`}>{k.label}</p>
              <p className="text-xs text-ink-soft">{k.sub}</p>
            </div>
          </li>
        ))}
      </ul>

      <figcaption className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-soft">
        <span className="flex items-center gap-2">
          <span className="block h-4 w-2 rounded-full bg-red" /> Changed gene
        </span>
        <span className="flex items-center gap-2">
          <span className="block h-4 w-2 rounded-full bg-[#aab6c9]" /> Working gene
        </span>
        <span className="w-full text-center">
          Simplified illustration: the ways one gene from each parent can combine when both parents carry one changed gene.
        </span>
      </figcaption>
    </figure>
  );
}
