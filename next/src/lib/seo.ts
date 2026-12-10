import type { Metadata } from 'next';
import { routing, type Locale } from '@/i18n/routing';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

// 1200x630 share image: src/app/opengraph-image.jpg (served at the site root)
const OG_IMAGE = { url: `${SITE_URL}/opengraph-image.jpg`, width: 1200, height: 630, alt: 'LS Media' };

export function buildMetadata(
  locale: Locale | string,
  path: string,
  opts: { title: string; description: string; noindex?: boolean },
): Metadata {
  const url = (l: string) => `${SITE_URL}/${l}${path}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: url(locale),
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, url(l)])),
        'x-default': url(routing.defaultLocale),
      },
    },
    openGraph: { title: opts.title, description: opts.description, url: url(locale), siteName: 'LS Media', locale, type: 'website', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: [OG_IMAGE.url] },
    ...(opts.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
