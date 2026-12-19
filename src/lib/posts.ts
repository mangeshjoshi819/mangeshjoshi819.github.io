import { getCollection, type CollectionEntry } from 'astro:content';
import type { SectionKey } from '../config';

export type AnyPost =
  | CollectionEntry<'writing'>
  | CollectionEntry<'learning'>
  | CollectionEntry<'books'>;

const isPublished = (p: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !p.data.draft;

const byDateDesc = (a: AnyPost, b: AnyPost) =>
  b.data.date.valueOf() - a.data.date.valueOf();

/** Published posts from one section, newest first. */
export async function getPosts<K extends SectionKey>(section: K) {
  const posts = await getCollection(section, isPublished);
  return (posts as AnyPost[]).sort(byDateDesc) as CollectionEntry<K>[];
}

/** Published posts from every section, newest first. */
export async function getAllPosts(): Promise<AnyPost[]> {
  const all = await Promise.all([
    getPosts('writing'),
    getPosts('learning'),
    getPosts('books'),
  ]);
  return all.flat().sort(byDateDesc);
}

export const postUrl = (p: AnyPost) => `/${p.collection}/${p.id}/`;

export const slugifyTag = (tag: string) =>
  tag.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export function readingTime(body: string | undefined) {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export function formatDate(d: Date, style: 'long' | 'short' = 'long') {
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
