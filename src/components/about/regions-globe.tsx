"use client";

import { useEffect, useRef, useState } from "react";
import land from "@/content/globe-points.json";
import type { Region } from "@/content/about";
import { useReducedMotion } from "@/lib/hooks";
import { PersonPhoto } from "@/components/page/person-photo";
import type { GlobeStage, PinScreen } from "../three/globe-stage";

const HQ = { id: "hq", lat: 39.16, lng: -75.52 };
const idOf = (i: number) => `r${i}`;

/**
 * The eight regional networks on the same globe as the homepage hero. Picking
 * a region turns the globe to it and shows who leads it; arcs run from the
 * headquarters in Dover to every region.
 */
export function RegionsGlobe({ regions }: { regions: Region[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<GlobeStage | null>(null);
  const [pins, setPins] = useState<PinScreen[]>([]);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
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
        import("../three/globe-stage").then(({ GlobeStage }) => {
          if (disposed || !canvas.current) return;
          try {
            const s = new GlobeStage(
              canvas.current,
              land as number[],
              [
                HQ,
                ...regions.map((r, i) => ({
                  id: idOf(i),
                  lat: r.at.lat,
                  lng: r.at.lng,
                })),
              ],
              "hq",
              matchMedia("(prefers-reduced-motion: reduce)").matches,
            );
            let lastSet = 0;
            s.onPins = (p) => {
              const now = performance.now();
              if (now - lastSet > 40) {
                lastSet = now;
                setPins(p);
              }
            };
            stage.current = s;
            s.start();
            setReady(true);
            setTimeout(() => s.focus(idOf(0)), 900);
            io = new IntersectionObserver(([x]) =>
              x.isIntersecting ? s.start() : s.stop(),
            );
            io.observe(canvas.current);
          } catch {
            /* no WebGL: the list and card still work */
          }
        });
      },
      { rootMargin: "300px" },
    );
    first.observe(el);
    return () => {
      disposed = true;
      first.disconnect();
      io?.disconnect();
      stage.current?.dispose();
    };
  }, [regions, reduced]);

  const choose = (i: number) => {
    setActive(i);
    stage.current?.focus(idOf(i));
  };
  const r = regions[active];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="order-2 lg:order-1">
        <div
          role="group"
          aria-label="Regions"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2"
        >
          {regions.map((x, i) => (
            <button
              key={x.name}
              type="button"
              onClick={() => choose(i)}
              aria-pressed={i === active}
              className={`flex items-center gap-2 rounded-2xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                i === active
                  ? "bg-white text-ink shadow-[0_20px_40px_-24px_rgb(0_0_0/0.8)]"
                  : "bg-white/8 text-white/80 ring-1 ring-white/10 hover:bg-white/15 hover:text-white"
              }`}
            >
              <span
                className={`size-2 shrink-0 rounded-full ${x.leads ? "bg-coral" : "bg-white/40"} ${i === active ? "ring-4 ring-coral/25" : ""}`}
              />
              {x.name}
            </button>
          ))}
        </div>

        <div className="glass-dark mt-5 rounded-3xl p-6" aria-live="polite">
          <div className="flex items-baseline justify-between gap-4">
            <p className="heading-lg">{r.name}</p>
            {r.code && (
              <p className="text-xs font-bold tracking-[0.16em] text-coral">
                {r.code}
              </p>
            )}
          </div>
          {r.leads ? (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {r.leads.map((l) => (
                <li
                  key={l.name}
                  className="flex items-center gap-3 rounded-2xl bg-white/8 p-2 pr-4"
                >
                  <PersonPhoto
                    name={l.name}
                    src={l.photo}
                    className="size-14 shrink-0 rounded-xl"
                  />
                  <span>
                    <span className="block text-sm font-semibold">
                      {l.name}
                    </span>
                    <span className="block text-xs text-white/70">
                      {l.title}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-white/75">
              Working in this region?{" "}
              <a
                href="/contact"
                className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                Get in touch
              </a>
            </p>
          )}
        </div>
      </div>

      <div className="relative order-1 mx-auto aspect-square w-full max-w-[40rem] lg:order-2">
        <div
          aria-hidden="true"
          className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgb(0_137_182/0.35),transparent)] blur-2xl"
        />
        <canvas
          ref={canvas}
          aria-hidden="true"
          className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-[1.4s] active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`}
        />
        {pins.map((p) => {
          if (p.id === "hq") return null;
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
              <span className="relative grid size-6 place-items-center">
                {on && (
                  <span
                    className="absolute inset-0 rounded-full bg-coral/60"
                    style={{ animation: "pulse-ring 2.2s ease-out infinite" }}
                  />
                )}
                <span
                  className={`relative size-2.5 rounded-full ${on ? "bg-white" : regions[i].leads ? "bg-coral" : "bg-white/60"}`}
                />
              </span>
              {on && (
                <span className="glass-dark absolute top-1/2 left-7 -translate-y-1/2 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap text-white">
                  {regions[i].code ?? regions[i].name}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
