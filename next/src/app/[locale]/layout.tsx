import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { MockStoreProvider } from '@/data/mockStore';
import { LanguageProvider } from '@/context/LanguageContext';
import { OrderCartProvider } from '@/context/OrderCartContext';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { CloudflareAnalytics } from '@/components/analytics/CloudflareAnalytics';
import { QuoteModalHost } from '@/components/pricing/QuoteModalHost';
import { SITE_URL } from '@/lib/seo';
import { Instrument_Serif } from 'next/font/google';
import './globals.css';

// Editorial display serif for headlines. next/font self-hosts it at build time (no runtime request to Google).
const serif = Instrument_Serif({ weight: '400', style: ['normal', 'italic'], subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-serif' });

const ORG_JSONLD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'LS Media',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={serif.variable}>
      <head>
        {process.env.NEXT_PUBLIC_MEDIA_URL && <link rel="preconnect" href={process.env.NEXT_PUBLIC_MEDIA_URL} />}
        <link rel="preload" href="/fonts/Manrope.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/JosefinSans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ORG_JSONLD }} />
        <NextIntlClientProvider>
          <MockStoreProvider>
            <LanguageProvider>
              <OrderCartProvider>
                <PublicLayout>{children}</PublicLayout>
                <QuoteModalHost />
                <CloudflareAnalytics />
              </OrderCartProvider>
            </LanguageProvider>
          </MockStoreProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
