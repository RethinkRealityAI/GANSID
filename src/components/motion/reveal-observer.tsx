'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const MAX_STAGGER = 6;

/**
 * Subtle entrance for content below the hero. Tags the blocks of each section
 * (or the items of a grid or list, staggered) and lets them rise in as they
 * reach the viewport. Content stays visible without JS, with reduced motion,
 * and in browsers without IntersectionObserver. Opt out with data-no-reveal.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('js-reveal');

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const t = e.target;
          t.setAttribute('data-reveal', 'in');
          io.unobserve(t);
          // Hand transitions back to the element's own hover styles once it has settled.
          setTimeout(() => t.setAttribute('data-reveal', 'done'), 1400);
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
    );

    const tag = (el: Element, i = 0) => {
      if (el.hasAttribute('data-reveal') || el.closest('[data-no-reveal]')) return;
      if (el.matches('.fade-up, .reveal, [aria-hidden="true"], script, style')) return;
      const r = el.getBoundingClientRect();
      if (r.height < 2 || el.classList.contains('sr-only')) return;
      (el as HTMLElement).style.setProperty('--ri', String(Math.min(i, MAX_STAGGER)));
      el.setAttribute('data-reveal', r.top < window.innerHeight * 0.94 && r.bottom > 0 ? 'done' : 'wait');
      if (el.getAttribute('data-reveal') === 'wait') io.observe(el);
    };
    const isGroup = (el: Element) =>
      el.children.length >= 2 && el.children.length <= 12 && (el.matches('ul, ol') || getComputedStyle(el).display === 'grid');

    const run = () => {
      const sections = document.querySelectorAll('main section');
      sections.forEach((sec, si) => {
        if (si === 0) return;
        sec.querySelectorAll(':scope > .container-x > *, :scope > div > .container-x > *').forEach((block) => {
          if (isGroup(block)) [...block.children].forEach((c, i) => tag(c, i));
          else {
            const inner = [...block.children].find(isGroup);
            if (block.children.length === 1 && inner) [...inner.children].forEach((c, i) => tag(c, i));
            else tag(block);
          }
        });
      });
    };
    const t = setTimeout(run, 60);
    return () => {
      clearTimeout(t);
      io.disconnect();
      document.querySelectorAll('[data-reveal]').forEach((el) => el.setAttribute('data-reveal', 'done'));
    };
  }, [pathname]);
  return null;
}
