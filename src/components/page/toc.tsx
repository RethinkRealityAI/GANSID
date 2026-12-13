'use client';

import { useEffect, useState } from 'react';

/** Sticky "On this page" list that follows the reader. */
export function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" className="rounded-3xl bg-mist p-5">
      <p className="eyebrow text-ink-soft">On this page</p>
      <ol className="mt-3 space-y-1">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? 'true' : undefined}
              className={`block rounded-xl px-3 py-2 text-sm transition-colors ${active === i.id ? 'bg-white font-semibold text-ink shadow-sm' : 'text-ink-soft hover:text-ink'}`}
            >
              {i.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
