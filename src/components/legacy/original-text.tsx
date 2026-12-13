import { legacyPageByPath, renderLegacy } from '@/lib/legacy';
import { originalsFor } from '@/content/replaced';

/**
 * "Full text from the original site": the old pages this redesigned page
 * replaces, word for word, each in a section that opens on click. The
 * redesigned page above stays the short version; nothing the old site said is lost.
 */
export function OriginalText({ route, tone = 'light' }: { route: string; tone?: 'light' | 'dark' }) {
  const pages = originalsFor(route)
    .map((p) => legacyPageByPath(p))
    .filter((p): p is NonNullable<typeof p> => Boolean(p && wordCount(p.markdown || '') >= 3));
  if (!pages.length) return null;
  return (
    <section
      id="original-text"
      aria-labelledby="original-text-h"
      className={tone === 'dark' ? 'bg-navy-deep py-16 text-white md:py-20' : 'bg-paper py-16 md:py-20'}
    >
      <div className="container-x">
        <h2 id="original-text-h" className="heading-lg">Full text from the original site</h2>
        <p className={`mt-3 max-w-2xl ${tone === 'dark' ? 'text-white/75' : 'text-ink-soft'}`}>
          Everything the earlier GANSID website said on this subject, word for word.
        </p>
        <div className="mt-8 grid gap-3">
          {pages.map((p) => (
            <details key={p.path} id={`original-${p.path.replace(/^\//, '').replace(/\//g, '-')}`} className="original-text group rounded-2xl border border-black/10 bg-white/80 text-ink shadow-sm backdrop-blur">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-lg font-semibold">
                <span>{p.h1 && p.h1 !== p.title ? `${p.h1}: ${p.title}` : p.title}</span>
                <span aria-hidden className="text-2xl leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="prose-gansid legacy-body max-w-[48rem] px-6 pb-8" dangerouslySetInnerHTML={{ __html: renderLegacy(p) }} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Words of real text: placeholder pages ("Coming Soon") and image-only tiles are left out. */
function wordCount(md: string) {
  // The page's own title heading does not count; every other heading does.
  const body = md.replace(/^#{1,2} [^\n]*\n+/, '');
  if (/^\s*coming soon\.?\s*$/i.test(body)) return 0;
  return body.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\]\([^)]*\)/g, ' ').split(/\s+/).filter((w) => /[a-z]/i.test(w)).length;
}
