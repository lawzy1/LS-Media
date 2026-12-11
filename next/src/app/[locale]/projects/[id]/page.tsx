import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';
import { ProjectDetailPage } from '@/screens/public/ProjectDetailPage';
import { PORTFOLIO_PROJECTS } from '@/data/projectsData';
import { routing } from '@/i18n/routing';
import { DICT } from '@/i18n/dict';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => PORTFOLIO_PROJECTS.map((p) => ({ locale, id: p.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const p = PORTFOLIO_PROJECTS.find((x) => x.id === id);
  if (!p) return {};
  const tr = (s: string) => (locale === 'nl' || locale === 'es' ? DICT[s]?.[locale] : undefined) ?? s;
  return buildMetadata(locale, `/projects/${id}`, { title: `${tr(p.title)} | LS Media`, description: tr(p.summary) });
}

export default async function Page({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  if (!PORTFOLIO_PROJECTS.some((p) => p.id === id)) notFound();
  return <ProjectDetailPage projectId={id} />;
}
