'use client';

import { useEffect, useRef, useState } from 'react';

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/** YouTube thumbnail that hides itself if it can't load, leaving whatever is painted behind it instead of a broken-image icon. */
export function YtThumb({ id, className, lazy }: { id: string; className: string; lazy?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const img = ref.current;
    // An error can fire before hydration attaches onError; catch that case too.
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={ytThumb(id)} alt="" loading={lazy ? 'lazy' : undefined} onError={() => setFailed(true)} className={className} />
  );
}
