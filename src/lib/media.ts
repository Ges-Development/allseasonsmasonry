import type { Media } from '@/payload-types';

type MaybeMedia = number | Media | null | undefined;

export function mediaUrl(media: MaybeMedia): string | null {
  if (!media || typeof media === 'number') return null;
  return media.url || null;
}

export function mediaAlt(media: MaybeMedia, fallback = ''): string {
  if (!media || typeof media === 'number') return fallback;
  return media.alt || fallback;
}
