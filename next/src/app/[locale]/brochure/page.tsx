import { setRequestLocale } from 'next-intl/server';
import { BrochurePage } from '@/screens/public/BrochurePage';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BrochurePage />;
}
