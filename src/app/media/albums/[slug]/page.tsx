import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AlbumCard, EventPill } from '@/components/media/album-card';
import { AlbumGallery } from '@/components/media/album-gallery';
import { DarkBackdrop } from '@/components/page/blocks';
import { Button } from '@/components/ui/button';
import { albumCover, getAlbum, getAlbums } from '@/lib/cms';

export async function generateStaticParams() {
  return (await getAlbums()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = await getAlbum((await params).slug);
  return a ? { title: `${a.title} photos`, description: `${a.title}, ${a.dateLabel}${a.location ? `, ${a.location}` : ''}.` } : {};
}

export default async function AlbumPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const album = await getAlbum(slug);
  if (!album) notFound();
  const all = await getAlbums();
  const i = all.findIndex((a) => a.slug === slug);
  const more = [all[i + 1], all[i + 2], all[i - 1]].filter(Boolean).slice(0, 3);
  const cover = albumCover(album);
  const n = album.photos.length;

  return (
    <>
      <section aria-labelledby="album-h" className="relative isolate overflow-hidden bg-[#0d0809] pt-[calc(var(--header-h)+3rem)] pb-14 text-white md:pb-16">
        {cover ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover.url} alt="" aria-hidden="true" className="absolute inset-0 -z-20 size-full scale-110 object-cover opacity-45 blur-2xl" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0d0809]/40 via-[#0d0809]/70 to-[#0d0809]" />
          </>
        ) : (
          <DarkBackdrop />
        )}
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-white/65">
            <a href="/media" className="hover:text-white">
              Videos and photos
            </a>{' '}
            /{' '}
            <a href="/media/albums" className="hover:text-white">
              Photo albums
            </a>
          </nav>
          <div className="fade-up mt-8 flex flex-wrap items-center gap-3">
            <EventPill type={album.eventType} />
            <span className="text-sm font-semibold text-white/70">
              {album.dateLabel}
              {album.location ? ` · ${album.location}` : ''}
            </span>
          </div>
          <h1 id="album-h" className="display-lg fade-up mt-4 max-w-4xl text-balance">
            {album.title}
          </h1>
          {album.summary && <p className="lede fade-up mt-5 max-w-2xl text-white/75">{album.summary}</p>}
          {n > 0 && (
            <p className="fade-up mt-6 text-sm text-white/60">
              {n} {n === 1 ? 'photo' : 'photos'} · Select any photo to view it full screen
            </p>
          )}
        </div>
      </section>

      <section aria-label="Photos" className="bg-[#0d0809] pb-24 md:pb-28">
        <div className="container-x">
          {n > 0 ? (
            <div className="rounded-[2rem] bg-paper p-3 md:p-4">
              <AlbumGallery album={album} />
            </div>
          ) : (
            <div className="glass-dark rounded-[2rem] p-8 text-white md:p-14">
              <p className="eyebrow text-coral">Moving over</p>
              <h2 className="heading-xl mt-3 max-w-2xl">These photos are being moved to the new site</h2>
              <p className="mt-3 max-w-xl text-white/70">Until they arrive, the full album is on GANSID’s current website.</p>
              {album.legacyUrl && (
                <div className="mt-8">
                  <Button href={album.legacyUrl} variant="light">
                    View on the current site
                  </Button>
                </div>
              )}
            </div>
          )}
          {n > 0 && album.legacyUrl && (
            <p className="mt-5 text-sm text-white/55">
              More photos from this event are still on{' '}
              <a href={album.legacyUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white">
                GANSID’s current site
              </a>{' '}
              while they move over.
            </p>
          )}
        </div>
      </section>

      {more.length > 0 && (
        <section aria-labelledby="more-h" className="bg-paper py-24">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="more-h" className="display-md">
                More albums
              </h2>
              <Button href="/media/albums" variant="ghost">
                All albums
              </Button>
            </div>
            <ul className="mt-10 grid grid-cols-1 gap-x-5 gap-y-8 pt-2 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((a) => (
                <li key={a.slug}>
                  <AlbumCard album={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
