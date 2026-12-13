import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { AlbumBrowser } from '@/components/media/album-browser';
import { SplitText } from '@/components/motion/split-text';
import { CtaBand, Wash } from '@/components/page/blocks';
import { getAlbums } from '@/lib/cms';

export const metadata: Metadata = {
  title: 'Photo albums',
  description: 'Photos from GANSID’s Congress, roundtables, seminars, awareness days and advocacy, by year and type of event.',
};

export default async function AlbumsPage() {
  const albums = await getAlbums();
  const photos = albums.reduce((n, a) => n + a.photos.length, 0);
  const years = new Set(albums.map((a) => a.date.slice(0, 4)));
  return (
    <>
      <section aria-labelledby="albums-h" className="relative isolate overflow-hidden bg-mist pt-[calc(var(--header-h)+3rem)] pb-24 md:pb-28">
        <Wash variant="b" />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-ink-soft">
            <a href="/" className="hover:text-ink">
              Home
            </a>{' '}
            /{' '}
            <a href="/media" className="hover:text-ink">
              Videos and photos
            </a>{' '}
            / <span className="font-semibold text-ink">Photo albums</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="max-w-3xl">
              <p className="eyebrow text-red">Photos</p>
              <SplitText as="h1" className="display-xl mt-4" lines={[{ text: 'Photo' }, { text: 'albums', className: 'text-red' }]} />
              <span id="albums-h" className="sr-only">
                Photo albums
              </span>
              <p className="lede fade-up mt-6 text-ink-soft">
                The Congress, roundtables, seminars, awareness days and advocacy across the network. Open an album to browse it full screen.
              </p>
            </div>
            <dl className="fade-up grid grid-cols-3 gap-3">
              {[
                { v: albums.length, l: 'albums' },
                { v: years.size, l: 'years' },
                { v: photos, l: 'photos here so far' },
              ].map((s) => (
                <div key={s.l} className="glass rounded-3xl px-5 py-4">
                  <dd className="text-3xl font-bold [font-family:var(--font-display)]">{s.v}</dd>
                  <dt className="mt-1 text-xs text-ink-soft">{s.l}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-12">
            <AlbumBrowser albums={albums} />
          </div>
        </div>
      </section>
      <CtaBand
        title="Were you there?"
        body="If you have photos from a GANSID event, the team would love to add them to the album."
        primary={{ label: 'Contact the team', href: '/contact' }}
        secondary={{ label: 'Watch the videos', href: '/media' }}
      />
      <OriginalText route="/media/albums/" />
    </>
  );
}
