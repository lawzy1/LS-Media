import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';
import { ProjectDetailPage } from '@/screens/public/ProjectDetailPage';
import { PORTFOLIO_PROJECTS } from '@/data/projectsData';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => PORTFOLIO_PROJECTS.map((p) => ({ locale, id: p.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const p = PORTFOLIO_PROJECTS.find((x) => x.id === id);
  if (!p) return {};
  return buildMetadata(locale, `/projects/${id}`, { title: `${p.title} | LS Media`, description: p.summary });
}

export default async function Page({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  if (!PORTFOLIO_PROJECTS.some((p) => p.id === id)) notFound();
  return <ProjectDetailPage projectId={id} />;
}
