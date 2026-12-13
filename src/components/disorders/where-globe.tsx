"use client";

import { useEffect, useRef, useState } from "react";
import land from "@/content/globe-points.json";
import { useReducedMotion } from "@/lib/hooks";
import type { GlobeStage, PinScreen } from "../three/globe-stage";

type Region = { name: string; lat: number; lng: number; note?: string };
const idOf = (i: number) => `w${i}`;

/**
 * "Where it is most common": the site's particle globe with a pin per region.
 * The globe tours the regions until the visitor picks one; the list beside it
 * carries the same information for anyone who can't or won't use the globe.
 */
export function WhereGlobe({
  regions,
  ranked,
  footnote,
}: {
  regions: Region[];
  ranked?: boolean;
  footnote?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<GlobeStage | null>(null);
  const [pins, setPins] = useState<PinScreen[]>([]);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    let disposed = false;
    let io: IntersectionObserver | undefined;
    const el = canvas.current;
    if (!el) return;
    const first = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        first.disconnect();
        import("../three/globe-stage")
          .then(({ GlobeStage }) => {
            if (disposed || !canvas.current) return;
            try {
              const s = new GlobeStage(
                canvas.current,
                land as number[],
                regions.map((r, i) => ({ id: idOf(i), lat: r.lat, lng: r.lng })),
                null,
                matchMedia("(prefers-reduced-motion: reduce)").matches,
              );
              let last = 0;
              s.onPins = (p) => {
                const now = performance.now();
                if (now - last > 40) {
                  last = now;
                  setPins(p);
                }
              };
              stage.current = s;
              s.start();
              setReady(true);
              setTimeout(() => s.focus(idOf(0)), 600);
              io = new IntersectionObserver(([x]) =>
                x.isIntersecting ? s.start() : s.stop(),
              );
              io.observe(canvas.current);
            } catch {
              /* no WebGL: the list still tells the whole story */
            }
          })
          .catch(() => {});
      },
      { rootMargin: "300px" },
    );
    first.observe(el);
    return () => {
      disposed = true;
      first.disconnect();
      io?.disconnect();
      stage.current?.dispose();
      stage.current = null;
    };
  }, [regions]);

  // Gentle tour through the regions until the visitor takes over.
  useEffect(() => {
    if (!ready || touched || reduced || regions.length < 2) return;
    const id = setTimeout(() => {
      const n = (active + 1) % regions.length;
      setActive(n);
      stage.current?.focus(idOf(n));
    }, 3800);
    return () => clearTimeout(id);
  }, [active, ready, touched, reduced, regions.length]);

  const choose = (i: number) => {
    setTouched(true);
    setActive(i);
    stage.current?.focus(idOf(i));
  };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div className="order-2 lg:order-1">
        <ol className="grid gap-2" aria-label="Regions">
          {regions.map((r, i) => (
            <li key={r.name}>
              <button
                type="button"
                onClick={() => choose(i)}
                aria-pressed={i === active}
                className={`flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition ${
                  i === active
                    ? "bg-white text-ink shadow-[0_20px_40px_-24px_rgb(0_0_0/0.8)]"
                    : "bg-white/6 text-white/85 ring-1 ring-white/10 hover:bg-white/12 hover:text-white"
                }`}
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold ${
                    i === active ? "bg-red text-white" : "bg-white/10 text-white"
                  }`}
                >
                  {ranked ? i + 1 : <span className="size-2 rounded-full bg-coral" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{r.name}</span>
                  {r.note && (
                    <span className={`block text-xs ${i === active ? "text-red" : "text-coral"}`}>
                      {r.note}
                    </span>
                  )}
                </span>
              </button>
            </li>
          ))}
        </ol>
        {footnote && <p className="mt-4 text-xs text-white/60">{footnote}</p>}
      </div>

      <div className="relative order-1 mx-auto aspect-square w-full max-w-[34rem] lg:order-2">
        <div
          aria-hidden="true"
          className="absolute inset-[10%] rounded-full bg-[radial-gradient(closest-side,rgb(215_38_46/0.28),transparent)] blur-2xl"
        />
        <canvas
          ref={canvas}
          aria-hidden="true"
          onPointerDown={() => setTouched(true)}
          className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-[1.4s] active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`}
        />
        {pins.map((p) => {
          const i = Number(p.id.slice(1));
          const on = i === active;
          return (
            <button
              key={p.id}
              type="button"
              tabIndex={-1}
              onClick={() => choose(i)}
              aria-label={regions[i].name}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
              style={{
                left: p.x,
                top: p.y,
                opacity: p.visible ? 1 : 0,
                pointerEvents: p.visible ? "auto" : "none",
              }}
            >
              <span className="relative grid size-7 place-items-center">
                <span
                  className="absolute inset-0 rounded-full bg-red/60"
                  style={{ animation: `pulse-ring ${on ? 1.8 : 3}s ease-out infinite` }}
                />
                <span className={`relative size-3 rounded-full ring-2 ring-white ${on ? "bg-red" : "bg-coral"}`} />
              </span>
              <span
                className={`absolute top-1/2 left-8 -translate-y-1/2 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap transition ${
                  on ? "bg-white text-ink" : "glass-dark text-white/85"
                }`}
              >
                {ranked && `${i + 1}. `}
                {regions[i].name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
