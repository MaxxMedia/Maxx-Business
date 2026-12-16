import type { Metadata } from 'next';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.maxxmedia.in'
).replace(/\/+$/, '');

export const SITE_NAME = 'Maxx Business Media';

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Maxx Business Media',
};

export type SeoImageInput =
  | string
  | {
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    };

export interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  image?: SeoImageInput;
  imageAlt?: string;
  type?: 'website' | 'article';
  robots?: Metadata['robots'];
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  twitterTitle,
  twitterDescription,
  image,
  imageAlt,
  type = 'website',
  robots,
}: BuildPageMetadataOptions): Metadata {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`;

  const ogImage = !image
    ? DEFAULT_OG_IMAGE
    : typeof image === 'string'
      ? { url: image, alt: imageAlt || title }
      : {
          url: image.url,
          ...(image.width ? { width: image.width } : {}),
          ...(image.height ? { height: image.height } : {}),
          alt: image.alt || imageAlt || title,
        };

  const twitterImageUrl =
    typeof image === 'string' ? image : image?.url || DEFAULT_OG_IMAGE.url;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: 'en_IN',
      url: canonicalPath,
      title: ogTitle || title,
      description: ogDescription || description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: twitterTitle || ogTitle || title,
      description: twitterDescription || ogDescription || description,
      images: [twitterImageUrl],
    },
    ...(robots ? { robots } : {}),
  };
}
