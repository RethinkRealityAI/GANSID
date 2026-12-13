'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { nav } from '@/content/site';
import { Button } from './ui/button';
import { LogoMark } from './ui/logo-mark';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Read the colour of whatever sits under the bar, so it turns to dark glass
  // over dark sections and photos instead of washing out to grey.
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = bar.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const y = r.top + r.height / 2;
      const xs = [0.04, 0.27, 0.5, 0.73, 0.96].map((f) => r.left + r.width * f);
      let darkVotes = 0;
      for (const x of xs) {
        const under = document.elementsFromPoint(x, y).find((n) => !el.closest('header')?.contains(n));
        if (under && isDarkAt(under)) darkVotes++;
      }
      // Only switch when the bar is mostly over a dark surface, so a bar that
      // straddles a light and a dark section stays light rather than grey.
      setDark(darkVotes >= 4);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    const t = setTimeout(check, 300);
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setMenu(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const onDark = dark && !open;
  const link = onDark ? 'text-white/85 hover:bg-white/12 hover:text-white' : 'text-ink/80 hover:bg-ink/5 hover:text-ink';

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top,0px))]">
      <div className="container-x">
        <div
          ref={bar}
          data-theme={onDark ? 'dark' : 'light'}
          className={`nav-glass flex h-16 items-center justify-between gap-4 rounded-full pr-2 pl-5 transition-[background-color,color,box-shadow,border-color] duration-500 ease-[var(--ease-out-expo)] ${
            onDark ? 'glass-dark text-white' : scrolled || open ? 'glass bg-white/75' : 'glass'
          }`}
        >
          <Link href="/" className="flex shrink-0 items-center" aria-label="GANSID home">
            {onDark ? (
              <span className="hidden items-center gap-2.5 sm:flex">
                <LogoMark className="size-11" />
                <span className="text-[0.62rem] leading-[1.15] font-bold tracking-[0.01em] text-white">
                  Global Action Network for Sickle Cell
                  <br />
                  and Other Inherited Blood Disorders
                </span>
              </span>
            ) : (
            <Image
              src="/brand/gansid-logo-landscape.png"
              alt="Global Action Network for Sickle Cell and Other Inherited Blood Disorders"
              width={4920}
              height={1320}
              priority
              className="hidden h-12 w-auto sm:block"
            />
            )}
            <span className="flex items-center gap-2 sm:hidden">
              <LogoMark className="size-9" />
              <span className="font-display text-2xl leading-none font-bold tracking-wide">GANSID</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block" onMouseLeave={() => setMenu(null)}>
            <ul className="flex items-center gap-1">
              {nav.map((g) => (
                <li key={g.label} className="relative" onMouseEnter={() => setMenu(g.children ? g.label : null)}>
                  {g.children ? (
                    <button
                      type="button"
                      className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.9375rem] font-semibold transition-colors ${link}`}
                      aria-expanded={menu === g.label}
                      onClick={() => setMenu(menu === g.label ? null : g.label)}
                    >
                      {g.label}
                      <svg viewBox="0 0 12 12" className={`size-3 transition-transform ${menu === g.label ? 'rotate-180' : ''}`} aria-hidden="true">
                        <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  ) : (
                    <Link href={g.href} className={`block rounded-full px-3.5 py-2 text-[0.9375rem] font-semibold transition-colors ${link}`}>
                      {g.label}
                    </Link>
                  )}
                  {g.children && menu === g.label && (
                    <div className="menu-in absolute top-full left-1/2 w-72 -translate-x-1/2 pt-3">
                      <ul className={`rounded-3xl p-2 ${onDark ? 'glass-dark' : 'glass bg-white/80'}`}>
                        {g.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className={`block rounded-2xl px-4 py-2.5 text-[0.9375rem] font-medium transition-colors ${
                                onDark ? 'text-white/85 hover:bg-white/10 hover:text-white' : 'text-ink/80 hover:bg-blush hover:text-crimson'
                              }`}>
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Button href="/donate">Donate</Button>
            </span>
            <button
              type="button"
              className={`grid size-12 place-items-center rounded-full lg:hidden ${onDark ? 'bg-white text-ink' : 'bg-ink text-white'}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-0 bottom-0 -z-10 overflow-y-auto bg-white pt-28 pb-[max(2rem,env(safe-area-inset-bottom,0px))] lg:hidden">
          <nav aria-label="Mobile" className="container-x">
            <ul className="divide-y divide-line">
              {nav.map((g) => (
                <li key={g.label} className="py-4">
                  <Link href={g.href} onClick={() => setOpen(false)} className="font-display text-4xl font-bold uppercase">
                    {g.label}
                  </Link>
                  {g.children && (
                    <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                      {g.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={() => setOpen(false)} className="text-ink-soft hover:text-crimson">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <Button href="/donate" size="lg" className="mt-8">
              Donate today
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

/** Walk up from the element under the bar to the first opaque background. */
function isDarkAt(start: Element): boolean {
  let n: Element | null = start;
  while (n && n !== document.documentElement) {
    const forced = n.getAttribute('data-nav');
    if (forced) return forced === 'dark';
    const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
    if (m) {
      const [r, g, b, a = '1'] = m;
      if (Number(a) > 0.5) {
        const lum = (0.2126 * Number(r) + 0.7152 * Number(g) + 0.0722 * Number(b)) / 255;
        return lum < 0.45;
      }
    }
    n = n.parentElement;
  }
  return false;
}
