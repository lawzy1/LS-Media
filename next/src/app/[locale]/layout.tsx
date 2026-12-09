import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import './globals.css';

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
  const t = await getTranslations('nav');

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>
          <header className="flex gap-4 p-4">
            <a href={`/${locale}`}>LS Media</a>
            <nav className="flex gap-3">
              <a href={`/${locale}/services`}>{t('services')}</a>
              <a href={`/${locale}/projects`}>{t('projects')}</a>
              <a href={`/${locale}/pricing`}>{t('pricing')}</a>
              <a href={`/${locale}/contact`}>{t('contact')}</a>
            </nav>
            <span className="ml-auto flex gap-2">
              {routing.locales.map((l) => (
                <a key={l} href={`/${l}`} hrefLang={l}>{l.toUpperCase()}</a>
              ))}
            </span>
          </header>
          <main>{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
