import { setRequestLocale } from 'next-intl/server';
import { ServicesPage } from '@/screens/public/ServicesPage';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ServicesPage />;
}
