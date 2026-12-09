import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { VirtualTourSection } from '@/components/tour/VirtualTourSection';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.virtualTour' });
  return buildMetadata(locale, '/virtual-tour', { title: t('title'), description: t('description') });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tour');
  return (
    <>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      <VirtualTourSection />
    </>
  );
}
