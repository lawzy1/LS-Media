import { setRequestLocale } from 'next-intl/server';
import { HomePage } from '@/screens/public/HomePage';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomePage />;
}
