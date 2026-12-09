import type { Metadata } from 'next';
import { routing, type Locale } from '@/i18n/routing';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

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
    openGraph: { title: opts.title, description: opts.description, url: url(locale), siteName: 'LS Media', locale },
    ...(opts.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
