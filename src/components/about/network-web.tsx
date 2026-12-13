"use client";

import { useState } from "react";
import { useInView } from "@/lib/hooks";
import { LogoMark } from "@/components/ui/logo-mark";

const COLORS = [
  "#e06a50",
  "#0089b6",
  "#f4a28c",
  "#5ad0ff",
  "#d7262e",
  "#ffffff",
];

/**
 * The six kinds of members around GANSID. Threads draw in when the diagram
 * comes into view, pulses run along them, and pointing at a member lights up
 * its thread.
 */
export function NetworkWeb({ members }: { members: string[] }) {
  const [ref, inView] = useInView<HTMLDivElement>("0px 0px -20% 0px");
  const [hot, setHot] = useState<number | null>(null);
  const n = members.length;
  const pts = members.map((_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return {
      x: 50 + Math.cos(a) * 38,
      y: 50 + Math.sin(a) * 38,
      ix: 50 + Math.cos(a) * 29,
      iy: 50 + Math.sin(a) * 29,
    };
  });

  return (
    <div
      ref={ref}
      className={`relative mx-auto aspect-square w-full max-w-[34rem] ${inView ? "net-on" : ""}`}
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 size-full overflow-visible"
      >
        <circle
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke="rgb(255 255 255 / 0.12)"
          strokeWidth="0.3"
          strokeDasharray="0.6 1.4"
        />
        <circle
          cx="50"
          cy="50"
          r="24"
          fill="none"
          stroke="rgb(255 255 255 / 0.08)"
          strokeWidth="0.3"
        />
        {/* member-to-member ring */}
        {pts.map((p, i) => {
          const q = pts[(i + 1) % n];
          return (
            <line
              key={`r${i}`}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              stroke="rgb(255 255 255 / 0.14)"
              strokeWidth="0.25"
              className="net-line"
              style={{ animationDelay: `${600 + i * 80}ms` }}
            />
          );
        })}
        {/* spokes to the centre */}
        {pts.map((p, i) => (
          <g key={`s${i}`}>
            <path
              id={`spoke-${i}`}
              d={`M50 50 L${p.ix} ${p.iy}`}
              stroke={hot === i ? COLORS[i] : "rgb(255 255 255 / 0.35)"}
              strokeWidth={hot === i ? 0.7 : 0.35}
              fill="none"
              className="net-line transition-[stroke,stroke-width] duration-300"
              style={{ animationDelay: `${i * 120}ms` }}
            />
            <circle r="0.9" fill={COLORS[i]} className="net-pulse">
              <animateMotion
                dur={`${2.6 + (i % 3) * 0.5}s`}
                repeatCount="indefinite"
                begin={`${i * 0.4}s`}
                keyPoints="1;0"
                keyTimes="0;1"
                calcMode="linear"
              >
                <mpath href={`#spoke-${i}`} />
              </animateMotion>
            </circle>
          </g>
        ))}
      </svg>

      <div className="absolute top-1/2 left-1/2 grid size-[30%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_0_0_10px_rgb(255_255_255/0.06),0_0_80px_rgb(0_137_182/0.5)]">
        <LogoMark animated className="size-[70%]" />
      </div>

      <ul>
        {members.map((m, i) => (
          <li
            key={m}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${pts[i].x}%`, top: `${pts[i].y}%` }}
            onMouseEnter={() => setHot(i)}
            onMouseLeave={() => setHot(null)}
          >
            <span
              className={`net-node glass-dark block max-w-[8.5rem] rounded-2xl px-3 py-2 text-center text-[0.6875rem] leading-tight font-semibold transition sm:max-w-[10rem] sm:px-4 sm:text-sm ${
                hot === i ? "scale-105 bg-white/20" : ""
              }`}
              style={{
                animationDelay: `${300 + i * 110}ms`,
                boxShadow:
                  hot === i
                    ? `0 0 0 1px ${COLORS[i]}, 0 20px 40px -20px ${COLORS[i]}`
                    : undefined,
              }}
            >
              <span
                aria-hidden="true"
                className="mr-1.5 inline-block size-2 rounded-full align-middle"
                style={{ background: COLORS[i] }}
              />
              {m}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
