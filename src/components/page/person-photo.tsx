'use client';

import { useState } from 'react';

/**
 * Portrait with initials underneath. The photo fades in over the initials once
 * it has loaded, so a slow or blocked image never leaves an empty card.
 */
export function PersonPhoto({ name, src, className = '' }: { name: string; src?: string; className?: string }) {
  const [state, setState] = useState<'loading' | 'ok' | 'failed'>(src ? 'loading' : 'failed');
  const initials = name
    .replace(/^(Mrs?\.|Ms\.|Dr\.?|Prof\.)\s*/i, '')
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  return (
    <span className={`relative grid place-items-center overflow-hidden bg-navy text-white ${className}`}>
      <span aria-hidden="true" className="text-2xl font-bold [font-family:var(--font-display)]">
        {initials}
      </span>
      {src && state !== 'failed' && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          loading="lazy"
          ref={(el) => {
            if (el?.complete && el.naturalWidth > 0 && state === 'loading') setState('ok');
          }}
          onLoad={() => setState('ok')}
          onError={() => setState('failed')}
          className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-500 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </span>
  );
}
