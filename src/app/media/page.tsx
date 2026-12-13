import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from 'next';
import { VideoTheatre } from '@/components/media/video-theatre';
import { SplitText } from '@/components/motion/split-text';
import { CtaBand, DarkBackdrop, HubHead, Wash } from '@/components/page/blocks';
import { ArrowUpRight } from '@/components/ui/icons';
import { AlbumCard } from '@/components/media/album-card';
import { Button } from '@/components/ui/button';
import { videoKinds, videos, youtubeChannel } from '@/content/pages/media';
import { getAlbums } from '@/lib/cms';

export const metadata: Metadata = {
  title: 'Videos and photos',
  description:
    'Congress sessions, webinars, global meetings and advocacy moments from GANSID, plus photo albums from the Congress and the regions.',
};

export default async function MediaPage() {
  const allAlbums = await getAlbums();
  const lead = allAlbums.find((a) => a.photos.length > 0);
  const next = allAlbums.filter((a) => a !== lead).slice(0, 3);
  const congressCount = videos.filter((v) => v.kind === 'congress').length;
  return (
    <>
      {/* Theatre as the hero */}
      <section aria-labelledby="watch-h" className="relative isolate overflow-hidden bg-[#0d0809] pt-[calc(var(--header-h)+3rem)] pb-20 text-white md:pb-28">
        <DarkBackdrop />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-white/65">
            <a href="/" className="hover:text-white">
              Home
            </a>{' '}
            / <span className="font-semibold text-white">Videos and photos</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 items-end gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="max-w-3xl">
              <p className="eyebrow text-coral">Watch</p>
              <SplitText as="h1" className="display-xl mt-4" lines={[{ text: 'Watch and' }, { text: 'look back', className: 'text-coral' }]} />
              <span id="watch-h" className="sr-only">
                Watch and look back
              </span>
              <p className="lede fade-up mt-6 text-white/75">
                {videos.length} talks and moments from the network: {congressCount} Congress sessions, the webinar series, meetings in the regions and the advocacy that put inherited blood disorders on the record.
              </p>
            </div>
            <a
              href={youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="fade-up inline-flex items-center gap-2 self-end rounded-full px-4 py-2 text-sm font-semibold text-white/80 ring-1 ring-white/20 transition hover:bg-white/10 hover:text-white"
            >
              GANSID on YouTube <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="mt-12">
            <VideoTheatre videos={videos} />
          </div>
        </div>
      </section>

      {/* What's in the library */}
      <section aria-label="Collections" className="border-t border-white/8 bg-ink py-14 text-white">
        <div className="container-x">
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {videoKinds.map((k) => (
              <li key={k.id} className="bg-ink p-6">
                <span className="text-4xl font-bold [font-family:var(--font-display)]">{videos.filter((v) => v.kind === k.id).length}</span>
                <p className="mt-2 font-bold">{k.label}</p>
                <p className="mt-1 text-sm text-white/60">{k.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Photo albums */}
      <section id="photos" aria-labelledby="photos-h" className="relative isolate scroll-mt-24 overflow-hidden bg-paper py-24 md:py-32">
        <Wash />
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <HubHead
              eyebrow="Photos"
              lines={['Photo', 'albums']}
              tone="coral"
              intro={`${allAlbums.length} albums from the Congress, roundtables, seminars, awareness days and advocacy. Open one to browse it full screen.`}
              id="photos-h"
            />
            <Button href="/media/albums" variant="dark">
              Browse all albums
            </Button>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-x-5 gap-y-8 pt-2 sm:grid-cols-2 lg:grid-cols-3">
            {lead && (
              <li className="sm:col-span-2 lg:col-span-3">
                <AlbumCard album={lead} featured />
              </li>
            )}
            {next.map((a) => (
              <li key={a.slug}>
                <AlbumCard album={a} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Never miss a session"
        body="Congress sessions and webinars are posted on GANSID’s YouTube channel. The newsletter tells you when the next webinar is on."
        primary={{ label: 'Get the newsletter', href: '/forms/newsletter' }}
        secondary={{ label: 'Subscribe on YouTube', href: youtubeChannel }}
      />
      <OriginalText route="/media/" />
    </>
  );
}
