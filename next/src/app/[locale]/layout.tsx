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
import './globals.css';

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
    <html lang={locale}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/logo.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Josefin+Sans:ital,wght@0,400;0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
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
