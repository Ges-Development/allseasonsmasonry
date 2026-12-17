import type { Metadata } from 'next';
import type { Media } from '@/payload-types';
import { companyLogo } from './brand';
import { mediaAlt, mediaUrl } from './media';

type MaybeMedia = number | Media | null | undefined;

function asMedia(value: MaybeMedia): Media | null {
  if (!value || typeof value !== 'object') return null;
  return value;
}

/** Open Graph and Twitter images. Relative media URLs resolve against metadataBase. */
export function pageSocialMetadata(opts: {
  title: string;
  description?: string;
  image?: MaybeMedia;
  fallbackImage?: MaybeMedia;
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  const media = asMedia(opts.image) || asMedia(opts.fallbackImage);
  const url = mediaUrl(media);
  const images = url
    ? [
        {
          url,
          alt: mediaAlt(media, opts.title),
          ...(media?.width ? { width: media.width } : {}),
          ...(media?.height ? { height: media.height } : {}),
        },
      ]
    : [{ url: companyLogo.src, alt: opts.title, width: companyLogo.width, height: companyLogo.height }];
  return {
    openGraph: {
      title: opts.title,
      description: opts.description,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      title: opts.title,
      description: opts.description,
      ...(images ? { images } : {}),
    },
  };
}
