/**
 * Loaders for CMS-managed content. Pages call these, never src/content
 * directly, so moving to Payload is a change here only.
 *
 * Today: static data from src/content (the site is a static export).
 * With Payload: replace each body with the Local API, for example
 *   const payload = await getPayload({ config });
 *   const { docs } = await payload.find({ collection: 'albums', where: { _status: { equals: 'published' } }, sort: '-date', depth: 1, limit: 200 });
 * and keep the return types. See docs/content-contracts.md.
 */
import { albums } from '@/content/albums';
import { jobs } from '@/content/jobs';
import { resources } from '@/content/pages/resources';
import type { Album, Job, Resource } from './types';

const byDateDesc = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);

export async function getAlbums(): Promise<Album[]> {
  return [...albums].sort(byDateDesc);
}

export async function getAlbum(slug: string): Promise<Album | undefined> {
  return albums.find((a) => a.slug === slug);
}

export async function getResources(): Promise<Resource[]> {
  return resources;
}

/** Open roles first, newest first. */
export async function getJobs(): Promise<Job[]> {
  return [...jobs].sort((a, b) => (a.status === b.status ? b.postedAt.localeCompare(a.postedAt) : a.status === 'open' ? -1 : 1));
}

export async function getJob(slug: string): Promise<Job | undefined> {
  return jobs.find((j) => j.slug === slug);
}

/** Album cover: the chosen cover, else the first photo. */
export const albumCover = (a: Album) => a.cover ?? a.photos[0];
export const albumYear = (a: Album) => a.date.slice(0, 4);
