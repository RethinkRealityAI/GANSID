"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { PersonPhoto } from "@/components/page/person-photo";
import { ArrowRight } from "@/components/ui/icons";

type Person = { name: string; role: string; photo?: string };

/**
 * Founders on a 3D ring. Drag or swipe to spin, arrows and keys step one by
 * one, and it turns slowly by itself until someone takes over. The card facing
 * the visitor is the one named below the ring.
 */
export function FoundersCarousel({ people }: { people: Person[] }) {
  const n = people.length;
  const step = 360 / n;
  const reduced = useReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const angle = useRef(0); // current, degrees
  const target = useRef(0);
  const drag = useRef<{ x: number; a: number; moved: boolean } | null>(null);
  const idleUntil = useRef(0);
  const [front, setFront] = useState(0);
  const [radius, setRadius] = useState(360);

  useEffect(() => {
    const fit = () =>
      setRadius(innerWidth < 640 ? 190 : innerWidth < 1024 ? 290 : 380);
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (!drag.current) {
        if (!reduced && t > idleUntil.current) target.current -= dt * 6; // slow drift
        angle.current +=
          (target.current - angle.current) *
          Math.min(1, dt * (reduced ? 30 : 6));
      }
      const a = angle.current;
      if (ringRef.current)
        ringRef.current.style.transform = `translateZ(${-radius}px) rotateY(${a}deg)`;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const rel = ((((i * step + a) % 360) + 540) % 360) - 180; // -180..180, 0 = facing
        const f = Math.cos((rel * Math.PI) / 180); // 1 front, -1 back
        el.style.opacity = String(0.25 + Math.max(0, f) * 0.75);
        el.style.filter = `saturate(${0.4 + Math.max(0, f) * 0.6}) brightness(${0.7 + Math.max(0, f) * 0.3})`;
      });
      const idx = ((Math.round(-a / step) % n) + n) % n;
      setFront((p) => (p === idx ? p : idx));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n, step, radius, reduced]);

  const go = (delta: number) => {
    idleUntil.current = performance.now() + 9000;
    target.current = Math.round(target.current / step) * step - delta * step;
  };
  const goTo = (i: number) => {
    idleUntil.current = performance.now() + 9000;
    const cur = Math.round(-target.current / step);
    let d = (i - (((cur % n) + n) % n)) % n;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    target.current = -(cur + d) * step;
  };

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, a: angle.current, moved: false };
    idleUntil.current = Infinity;
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    angle.current = d.a + dx * 0.25;
    target.current = angle.current;
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    target.current = Math.round(angle.current / step) * step;
    idleUntil.current = performance.now() + 9000;
  };

  const p = people[front];

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Founders"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div
        className="relative mx-auto h-[24rem] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[28rem] lg:h-[32rem]"
        style={{ perspective: "1400px" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={onUp}
      >
        <div
          ref={ringRef}
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          <ul
            style={{ transformStyle: "preserve-3d" }}
            className="absolute inset-0"
          >
            {people.map((x, i) => (
              <li
                key={x.name}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="absolute top-1/2 left-1/2 w-52 sm:w-60 lg:w-72"
                style={{
                  transform: `translate(-50%, -50%) rotateY(${i * step}deg) translateZ(${radius}px)`,
                }}
                aria-hidden={i !== front}
              >
                <div className="group relative overflow-hidden rounded-[1.75rem] bg-navy [backface-visibility:hidden] shadow-[0_40px_80px_-40px_rgb(16_40_76/0.8)] ring-1 ring-white/10">
                  <PersonPhoto
                    name={x.name}
                    src={x.photo}
                    className="aspect-[4/5] w-full bg-[radial-gradient(120%_90%_at_20%_0%,#1a3c6e,#10284c_60%,#9b1519_140%)] [&>span]:text-6xl"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-5 pt-16 text-white">
                    <p className="text-[0.6875rem] font-bold tracking-[0.16em] text-coral uppercase">
                      {x.role}
                    </p>
                    <p className="mt-1 text-lg leading-tight font-bold">
                      {x.name}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {/* floor shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[15%] bottom-0 h-10 rounded-[50%] bg-ink/15 blur-2xl"
        />
      </div>

      <div className="mt-8 flex flex-col items-center gap-5">
        <p aria-live="polite" className="text-center">
          <span className="block text-xs font-bold tracking-[0.16em] text-red uppercase">
            {p.role}
          </span>
          <span className="heading-lg mt-1 block text-ink">{p.name}</span>
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous founder"
            className="grid size-12 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition hover:bg-ink hover:text-white"
          >
            <ArrowRight className="size-5 rotate-180" />
          </button>
          <div
            role="group"
            aria-label="Choose a founder"
            className="flex gap-2"
          >
            {people.map((x, i) => (
              <button
                key={x.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={x.name}
                aria-pressed={i === front}
                className={`h-2.5 rounded-full transition-all ${i === front ? "w-8 bg-red" : "w-2.5 bg-ink/20 hover:bg-ink/40"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next founder"
            className="grid size-12 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition hover:bg-ink hover:text-white"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
