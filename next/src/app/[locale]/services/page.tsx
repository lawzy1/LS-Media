import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildMetadata, SITE_URL } from '@/lib/seo';

const SERVICES_JSONLD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Service',
  provider: { '@type': 'Organization', name: 'LS Media', url: SITE_URL },
  serviceType: ['3D architectural rendering', 'Real estate photo and video editing', 'Floor plans', 'Architectural animation'],
  areaServed: 'Europe',
});
import { ServicesPage } from '@/screens/public/ServicesPage';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.services' });
  return buildMetadata(locale, '/services', { title: t('title'), description: t('description') });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SERVICES_JSONLD }} />
      <ServicesPage />
    </>
  );
}
