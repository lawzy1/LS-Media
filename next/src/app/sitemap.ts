import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { allPaths } from '@/data/pages';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((l) =>
    allPaths().map((p) => ({
      url: `${SITE_URL}/${l}${p}`,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((x) => [x, `${SITE_URL}/${x}${p}`])),
      },
    })),
  );
}
