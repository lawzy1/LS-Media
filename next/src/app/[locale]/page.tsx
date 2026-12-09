import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  return (
    <section className="p-8">
      <h1 className="text-4xl font-semibold">{t('title')}</h1>
      <p>{t('lead')}</p>
    </section>
  );
}
