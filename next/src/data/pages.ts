import { PORTFOLIO_PROJECTS } from './projectsData';

// Every indexable public page, locale-less. Used by sitemap and the post-build checks.
export const PAGES: { path: string; titleKey: string }[] = [
  { path: '', titleKey: 'home' },
  { path: '/services', titleKey: 'services' },
  { path: '/projects', titleKey: 'projects' },
  { path: '/pricing', titleKey: 'pricing' },
  { path: '/about', titleKey: 'about' },
  { path: '/contact', titleKey: 'contact' },
  { path: '/company-profile', titleKey: 'companyProfile' },
  { path: '/brochure', titleKey: 'brochure' },
  { path: '/virtual-tour', titleKey: 'virtualTour' },
];

export const allPaths = (): string[] => [
  ...PAGES.map((p) => p.path),
  ...PORTFOLIO_PROJECTS.map((p) => `/projects/${p.id}`),
];
