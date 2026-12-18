import type { Metadata } from 'next';

export const SITE_NAME = 'DemandFlow Media';
export const DEFAULT_SITE_URL = 'https://demandflowmedia.example';

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return DEFAULT_SITE_URL;
  return configured.replace(/\/$/, '');
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  publishedTime?: string;
  authors?: string[];
  tags?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = '/images/brand/demandflow-og.svg',
  type = 'website',
  noIndex = false,
  publishedTime,
  authors,
  tags,
}: PageSeoInput): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: normalizedPath,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {
          robots: {
            index: true,
            follow: true,
          },
        }),
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: normalizedPath,
      siteName: SITE_NAME,
      type,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && authors ? { authors } : {}),
      ...(type === 'article' && tags ? { tags } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [ogImage],
    },
  };
}
