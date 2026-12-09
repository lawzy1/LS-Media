import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'nl', 'es'],
  defaultLocale: 'en',
  localePrefix: 'always',
  localeDetection: false, // never force a language by IP/browser; Home suggests /nl instead
});

export type Locale = (typeof routing.locales)[number];
