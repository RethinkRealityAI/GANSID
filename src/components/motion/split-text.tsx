'use client';

import { Fragment, useEffect, useRef, type ElementType, type ReactNode } from 'react';
import { useInView, useReducedMotion } from '@/lib/hooks';

/**
 * Headline that rises in word by word (masked per line) when it enters view.
 * `lines` lets callers colour individual lines. Text is real DOM text.
 */
export function SplitText({
  lines,
  as: Tag = 'h2',
  className = '',
  delay = 0,
}: {
  lines: { text: string; className?: string }[];
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  const [ref, inView] = useInView<HTMLElement>('0px 0px -8% 0px');
  let i = 0;
  return (
    <Tag ref={ref} className={`${className} ${inView ? 'split-anim' : ''}`} aria-label={lines.map((l) => l.text).join(' ')}>
      {lines.map((l, li) => (
        <span key={li} className={`split-line ${l.className ?? ''}`} aria-hidden="true">
          {l.text.split(' ').map((w, wi) => (
            <Fragment key={wi}>
              <span className="split-word" style={{ ['--i' as string]: i++, ['--d' as string]: `${delay}ms` }}>
                {w}
              </span>{' '}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}

/** Paragraph whose words light up as the reader scrolls through it. */
export function ScrollWords({ text, className = '' }: { text: string; className?: string }) {
  return <ScrollWordsInner text={text} className={className} />;
}

function ScrollWordsInner({ text, className }: { text: string; className: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = [...el.querySelectorAll<HTMLSpanElement>('[data-w]')];
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const start = innerHeight * 0.85;
      const end = innerHeight * 0.35;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
      const lit = p * words.length;
      words.forEach((w, i) => {
        const v = Math.min(1, Math.max(0, lit - i));
        w.style.opacity = String(0.16 + v * 0.84);
      });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    addEventListener('scroll', on, { passive: true });
    return () => {
      removeEventListener('scroll', on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span data-w style={{ transition: 'opacity .25s linear' }}>
            {w}
          </span>{' '}
        </Fragment>
      ))}
    </p>
  );
}

/**
 * Number that counts up once visible. The largest number in the string animates
 * (so "~100M", "300,000" and "<1 in 10,000" all work); everything else stays put.
 */
export function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const elRef = useRef<HTMLSpanElement | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = elRef.current;
    if (!inView || !el || reduced) return;
    const tokens = [...value.matchAll(/\d[\d,]*/g)];
    if (!tokens.length) return;
    const big = tokens.reduce((a, b) => (parseInt(b[0].replace(/,/g, ''), 10) > parseInt(a[0].replace(/,/g, ''), 10) ? b : a));
    const target = parseInt(big[0].replace(/,/g, ''), 10);
    const pre = value.slice(0, big.index);
    const post = value.slice((big.index ?? 0) + big[0].length);
    const commas = big[0].includes(',');
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1600);
      const e = 1 - Math.pow(1 - k, 4);
      const n = Math.round(target * e);
      el.textContent = pre + (commas ? n.toLocaleString('en-US') : String(n)) + post;
      if (k < 1) raf = requestAnimationFrame(step);
      else el.textContent = value;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduced]);
  return (
    <span
      ref={(n) => {
        ref.current = n;
        elRef.current = n;
      }}
      className={`tabular-nums ${className}`}
    >
      {value}
    </span>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
