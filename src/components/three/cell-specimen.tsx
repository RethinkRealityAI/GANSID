"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";
import type { SpecimenMode } from "@/content/disorders";
import type { SpecimenStage } from "./specimen-stage";
import { specimenNotes } from "@/content/specimen-notes";
import { SpecimenNotes } from "./specimen-notes";

export type SpecimenItem = {
  mode: SpecimenMode;
  name: string;
  healthyLabel: string;
  affectedLabel: string;
  healthy: string;
  affected: string;
};

/**
 * A 3D "specimen lens": a cell (or a drop of blood) you can turn, shown healthy
 * and then as the disorder changes it. One item gives a Healthy / affected
 * toggle; several items (the overview page) add a disorder picker and the lens
 * tours through them until the visitor takes over.
 */
export function CellSpecimen({
  items,
  tone = "dark",
}: {
  items: SpecimenItem[];
  tone?: "dark" | "light";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<SpecimenStage | null>(null);
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [affected, setAffected] = useState(false);
  const [touched, setTouched] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const item = items[idx];

  // Boot the WebGL stage once the lens is near the viewport.
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    let disposed = false;
    let io: IntersectionObserver | null = null;
    const boot = () =>
      import("./specimen-stage")
        .then(({ SpecimenStage }) => {
          if (disposed) return;
          try {
            const s = new SpecimenStage(
              canvas,
              items[0].mode,
              matchMedia("(prefers-reduced-motion: reduce)").matches,
            );
            stageRef.current = s;
            setReady(true);
            io = new IntersectionObserver(
              ([e]) => (e.isIntersecting ? s.start() : s.stop()),
              { rootMargin: "100px" },
            );
            io.observe(wrap);
          } catch {
            setFailed(true);
          }
        })
        .catch(() => setFailed(true));
    const first = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          first.disconnect();
          boot();
        }
      },
      { rootMargin: "300px" },
    );
    first.observe(wrap);
    return () => {
      disposed = true;
      first.disconnect();
      io?.disconnect();
      stageRef.current?.dispose();
      stageRef.current = null;
    };
    // items[0] only seeds the first mode; later changes go through setMode.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    stageRef.current?.setMode(item.mode);
  }, [item.mode, ready]);
  useEffect(() => {
    stageRef.current?.setState(affected ? 1 : 0);
  }, [affected, ready]);

  // Self-guided tour until the visitor interacts: healthy → affected → next.
  useEffect(() => {
    if (touched || reduced || !ready) return;
    const id = setTimeout(
      () => {
        if (!affected) setAffected(true);
        else {
          setAffected(false);
          if (items.length > 1) setIdx((i) => (i + 1) % items.length);
        }
      },
      affected ? 4200 : 2600,
    );
    return () => clearTimeout(id);
  }, [affected, touched, reduced, ready, items.length]);

  const take = () => setTouched(true);
  const dark = tone === "dark";

  return (
    <figure className="relative mx-auto w-full max-w-[22rem] sm:max-w-[30rem]">
      {items.length > 1 && (
        <div
          role="group"
          aria-label="Choose a disorder"
          className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3"
        >
          {items.map((it, i) => (
            <button
              key={it.mode}
              type="button"
              aria-pressed={i === idx}
              onClick={() => {
                take();
                setIdx(i);
                setAffected(true);
              }}
              className={`rounded-full px-3 py-2 text-xs font-bold tracking-wide whitespace-nowrap transition ${
                i === idx
                  ? "bg-ink text-white"
                  : "bg-white/70 text-ink-soft ring-1 ring-ink/10 hover:bg-white hover:text-ink"
              }`}
            >
              {it.name}
            </button>
          ))}
        </div>
      )}

      <div
        ref={wrapRef}
        onPointerDown={take}
        className="relative aspect-square w-full"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`3D illustration: ${affected ? item.affectedLabel : item.healthyLabel}. ${affected ? item.affected : item.healthy}`}
          className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 [filter:drop-shadow(0_30px_35px_rgb(20_4_8/0.45))] active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`}
        />
        {(!ready || failed) && (
          <div
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center"
          >
            <div className="size-2/5 rounded-full bg-[radial-gradient(circle_at_50%_50%,#7a0d12_0%,#7a0d12_28%,#c0161f_46%,#e0403a_70%,#9b1519_100%)] shadow-[0_20px_50px_-10px_rgb(0_0_0/0.6)]" />
          </div>
        )}
        <SpecimenNotes
          notes={specimenNotes[item.mode][affected ? "affected" : "healthy"]}
          dark={dark}
          keyFor={`${item.mode}-${affected}`}
          onOpen={take}
        />
        {ready && !touched && (
          <span className="pointer-events-none absolute bottom-[4%] left-1/2 -translate-x-1/2 rounded-full bg-ink/45 px-3 py-1 text-[11px] font-semibold tracking-wide text-white/90 backdrop-blur">
            Drag to turn · tap a label
          </span>
        )}
      </div>

      <div
        role="group"
        aria-label="Show cell state"
        className={`relative z-10 mx-auto -mt-2 flex w-fit rounded-full p-1 shadow-lg ${dark ? "glass-dark bg-ink/60" : "bg-white ring-1 ring-ink/10"}`}
      >
        {[false, true].map((v) => (
          <button
            key={String(v)}
            type="button"
            aria-pressed={affected === v}
            onClick={() => {
              take();
              setAffected(v);
            }}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              affected === v
                ? v
                  ? "bg-red text-white"
                  : "bg-white text-ink"
                : dark
                  ? "text-white/75 hover:text-white"
                  : "text-ink-soft hover:text-ink"
            }`}
          >
            {v ? item.affectedLabel : item.healthyLabel}
          </button>
        ))}
      </div>
      <figcaption
        aria-live="polite"
        className={`mx-auto mt-4 max-w-sm text-center text-sm leading-relaxed ${dark ? "text-white/85" : "text-ink-soft"}`}
      >
        {affected ? <q>{item.affected}</q> : item.healthy}
      </figcaption>
    </figure>
  );
}
