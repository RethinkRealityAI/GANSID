"use client";

import { useState } from "react";
import type { BodySpot, IconName } from "@/content/disorder-explainers";
import { Icon } from "./icon";

/* ------------------------------------------------------------- figure --- */

// Left half of the outline (viewer's left), head to crotch, on a 200 × 440
// canvas. The right half is mirrored and the whole thing smoothed.
const HALF: [number, number][] = [
  [100, 7], [89, 9], [81, 16], [77.5, 27], [78, 40], [81, 50], [86, 58], [91, 63],
  [92, 72], [86, 77], [72, 80], [60, 84], [53, 92], [50, 104],
  [47, 124], [44, 146], [41, 168], [37, 192], [34, 216], [31, 236],
  [27, 248], [28, 262], [34, 267], [39, 258], [40, 244],
  [44, 222], [49, 198], [53, 174], [57, 150], [60, 128],
  [62, 150], [62, 176], [64, 196], [61, 214], [60, 234],
  [62, 262], [65, 292], [67, 318], [67.5, 334], [69, 358], [70, 382], [72, 402],
  [73, 412], [62, 421], [63, 429], [90, 430], [92, 418],
  [90, 402], [92, 372], [93.5, 342], [94, 318], [96, 282], [99, 250],
];

function outline() {
  const right = HALF.slice(1, -1)
    .map(([x, y]) => [200 - x, y] as [number, number])
    .reverse();
  const pts = [...HALF, [101, 250] as [number, number], ...right];
  const n = pts.length;
  const at = (i: number) => pts[(i + n) % n];
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d + "Z";
}
const BODY = outline();
const mirror = (d: string) =>
  d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${(200 - +x).toFixed(1)} ${y}`);

type Organ = { id: string; d?: string; c?: [number, number, number]; e?: [number, number, number, number] };

const KIDNEY = "M85 178 C78 178 75 186 77 194 C79 201 88 201 89 195 C86 191 86 186 89 182 C88 179 87 178 85 178Z";
const ADRENAL = "M80 179 Q85 171 90 178 Q85 176 80 179Z";
const EYE = "M86 44 Q92 39.5 98 44 Q92 47.5 86 44Z";
const LUNG = "M95 92 C85 92 73 100 71 120 C69 136 71 148 78 151 C86 153 94 147 96 140 L96 96Z";
const SHIN = "M77 362 C77 358 86 358 86 362 L86 384 C86 388 77 388 77 384Z";

const ORGANS: Organ[] = [
  { id: "brain", d: "M81 29 C80 15 91 9 100 9 C109 9 120 15 119 29 C119 37 111 41 100 41 C89 41 81 37 81 29Z" },
  { id: "eyes", d: EYE },
  { id: "eyes", d: mirror(EYE) },
  { id: "thyroid", d: "M100 71 C95 66 90 68 91 73 C92 77 97 76 100 74 C103 76 108 77 109 73 C110 68 105 66 100 71Z" },
  { id: "lungs", d: LUNG },
  { id: "lungs", d: "M105 92 C115 92 127 100 129 120 C131 136 129 148 122 151 C114 153 108 147 106 140 C111 133 106 127 105 119Z" },
  { id: "heart", d: "M105 116 C102 110 94 111 94 118 C94 126 103 131 108 136 C113 130 119 124 118 117 C117 111 109 111 105 116Z" },
  { id: "liver", d: "M65 151 C77 144 100 146 113 152 C111 160 99 166 87 170 C76 172 67 166 65 158Z" },
  { id: "gall", d: "M89 164 C86 168 87 174 91 175 C95 175 96 168 93 164Z" },
  { id: "stomach", d: "M105 157 C110 151 120 154 120 162 C120 172 111 178 103 174 C107 168 107 163 105 157Z" },
  { id: "spleen", d: "M127 150 C133 150 137 158 135 166 C133 172 127 172 125 166 C123 160 123 152 127 150Z" },
  { id: "kidneys", d: KIDNEY },
  { id: "kidneys", d: mirror(KIDNEY) },
  { id: "adrenals", d: ADRENAL },
  { id: "adrenals", d: mirror(ADRENAL) },
  { id: "gut", d: "M75 205 C75 197 125 197 125 205 L125 223 C125 231 75 231 75 223Z" },
  { id: "muscles", e: [52, 128, 5, 17] },
  { id: "muscles", e: [148, 128, 5, 17] },
  { id: "muscles", e: [80.5, 274, 9, 27] },
  { id: "muscles", e: [119.5, 274, 9, 27] },
  { id: "muscles", e: [79, 352, 6, 18] },
  { id: "muscles", e: [121, 352, 6, 18] },
  { id: "shins", d: SHIN },
  { id: "shins", d: mirror(SHIN) },
  { id: "hands", e: [33, 254, 6, 10] },
  { id: "hands", e: [167, 254, 6, 10] },
  { id: "jShoulder", c: [64, 90, 5] },
  { id: "jShoulder", c: [136, 90, 5] },
  { id: "jElbow", c: [45, 168, 5] },
  { id: "jElbow", c: [155, 168, 5] },
  { id: "jHip", c: [77, 234, 5] },
  { id: "jHip", c: [123, 234, 5] },
  { id: "jKnee", c: [81, 324, 6] },
  { id: "jKnee", c: [119, 324, 6] },
  { id: "jAnkle", c: [82, 408, 4.5] },
  { id: "jAnkle", c: [118, 408, 4.5] },
];

const GROUP: Record<BodySpot, string[]> = {
  brain: ["brain"],
  eyes: ["eyes"],
  endocrine: ["thyroid", "adrenals"],
  lungs: ["lungs"],
  heart: ["heart"],
  liver: ["liver"],
  gall: ["gall"],
  spleen: ["spleen"],
  kidneys: ["kidneys"],
  joints: ["jShoulder", "jElbow", "jHip", "jKnee", "jAnkle"],
  elbow: ["jElbow"],
  knee: ["jKnee"],
  ankle: ["jAnkle"],
  legs: ["shins"],
  muscles: ["muscles"],
  hands: ["hands"],
};

/** Where the numbered marker sits for each spot. */
const AT: Record<BodySpot, [number, number]> = {
  brain: [100, 22],
  eyes: [108, 44],
  endocrine: [100, 72],
  lungs: [82, 122],
  heart: [107, 122],
  liver: [78, 158],
  gall: [91, 170],
  spleen: [129, 160],
  kidneys: [117, 189],
  joints: [136, 90],
  elbow: [155, 168],
  knee: [119, 324],
  ankle: [118, 408],
  legs: [119, 373],
  muscles: [119.5, 274],
  hands: [167, 254],
};

type Spot = { at: BodySpot; title: string; body: string };

function Shape({ o, cls, onClick }: { o: Organ; cls: string; onClick?: () => void }) {
  const p = { className: cls, onClick, vectorEffect: "non-scaling-stroke" as const };
  if (o.c) return <circle cx={o.c[0]} cy={o.c[1]} r={o.c[2]} {...p} />;
  if (o.e) return <ellipse cx={o.e[0]} cy={o.e[1]} rx={o.e[2]} ry={o.e[3]} {...p} />;
  return <path d={o.d} {...p} />;
}

/**
 * An anatomical figure with the organs drawn in. The organs a disorder affects
 * are outlined in coral; picking one (on the figure or in the list) lights it
 * up and shows what happens there.
 */
export function BodyMap({
  spots,
  aside,
}: {
  spots: Spot[];
  aside?: { icon: IconName; title: string; body: string }[];
}) {
  const [active, setActive] = useState(0);
  const s = spots[active];
  const lit = new Set(GROUP[s.at]);
  const owner = new Map<string, number>();
  spots.forEach((x, i) => GROUP[x.at].forEach((g) => owner.has(g) || owner.set(g, i)));

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
      <figure className="relative mx-auto w-full max-w-[17rem] sm:max-w-[21rem]">
        <div
          aria-hidden="true"
          className="absolute inset-x-[2%] top-[8%] bottom-[8%] rounded-full bg-[radial-gradient(closest-side,rgb(0_137_182/0.32),transparent)] blur-2xl"
        />
        <svg viewBox="0 0 200 440" className="relative w-full overflow-visible" role="img" aria-label={`Body diagram showing: ${s.title}`}>
          <defs>
            <linearGradient id="bm-body" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.05" />
            </linearGradient>
            <radialGradient id="bm-lit" cx="0.4" cy="0.35" r="0.8">
              <stop offset="0" stopColor="#ff8a7a" />
              <stop offset="0.6" stopColor="#e0403a" />
              <stop offset="1" stopColor="#b31b22" />
            </radialGradient>
            <filter id="bm-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path d={BODY} fill="url(#bm-body)" stroke="#ffffff" strokeOpacity="0.32" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          {/* spine and trachea, very faint, for structure */}
          <path d="M100 60 L100 92 M100 92 L100 240" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1.2" strokeDasharray="2 3" fill="none" />

          {ORGANS.map((o, i) => {
            const isLit = lit.has(o.id);
            const own = owner.get(o.id);
            const relevant = own != null;
            return (
              <Shape
                key={i}
                o={o}
                onClick={relevant ? () => setActive(own!) : undefined}
                cls={`transition-all duration-500 ${relevant ? "cursor-pointer" : ""} ${
                  isLit
                    ? "fill-[url(#bm-lit)] stroke-white [filter:url(#bm-glow)] [stroke-width:1.2]"
                    : relevant
                      ? "fill-coral/15 stroke-coral/80 hover:fill-coral/35 [stroke-width:1]"
                      : "fill-white/[0.04] stroke-white/30 [stroke-width:0.8]"
                }`}
              />
            );
          })}

          {spots.map((x, i) => {
            const [cx, cy] = AT[x.at];
            const on = i === active;
            if (on) return null;
            return (
              <g key={x.at} className="cursor-pointer" onClick={() => setActive(i)}>
                <circle cx={cx} cy={cy} r="5.5" className="fill-navy-deep stroke-coral" strokeWidth="1.2" />
                <text x={cx} y={cy + 2.4} textAnchor="middle" className="pointer-events-none fill-white text-[6.5px] font-bold">
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </figure>

      <div>
        <ol className="flex flex-wrap gap-2" aria-label="Parts of the body">
          {spots.map((x, i) => (
            <li key={x.at}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`flex items-center gap-2 rounded-full py-2 pr-4 pl-2 text-sm font-semibold transition ${
                  i === active
                    ? "bg-white text-ink"
                    : "bg-white/8 text-white/80 ring-1 ring-white/10 hover:bg-white/15 hover:text-white"
                }`}
              >
                <span
                  className={`grid size-6 place-items-center rounded-full text-[11px] font-bold ${i === active ? "bg-red text-white" : "bg-white/15"}`}
                >
                  {i + 1}
                </span>
                {x.title}
              </button>
            </li>
          ))}
        </ol>
        <div aria-live="polite" className="glass-dark mt-5 rounded-3xl p-6 md:p-8">
          <p className="eyebrow text-coral">
            {String(active + 1).padStart(2, "0")} / {String(spots.length).padStart(2, "0")}
          </p>
          <p className="heading-xl mt-2">{s.title}</p>
          <p className="mt-3 text-lg leading-relaxed text-white/85">{s.body}</p>
        </div>
        {aside && (
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {aside.map((a) => (
              <li key={a.title} className="glass-dark rounded-2xl p-4">
                <Icon name={a.icon} className="size-5 text-coral" />
                <p className="mt-2 text-sm font-bold">{a.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/70">{a.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
