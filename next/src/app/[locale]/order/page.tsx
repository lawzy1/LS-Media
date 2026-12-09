import { setRequestLocale } from 'next-intl/server';
import { OrderPage } from '@/screens/public/OrderPage';
import { buildMetadata } from '@/lib/seo';

export function generateMetadata() {
  return { ...buildMetadata('en', '/order', { title: 'Build Your Order | LS Media', description: 'Build and send your LS Media order.', noindex: true }), alternates: undefined };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <OrderPage />;
}
