// Usage: node scripts/check-seo.mjs <baseUrl>  (e.g. http://localhost:3000)
const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const locales = ['en', 'nl', 'es'];
let failed = 0;
const check = (ac, name, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${ac}: ${name}`);
  if (!ok) failed++;
};
const get = async (p) => {
  const r = await fetch(base + p, { redirect: 'manual' });
  return { status: r.status, html: await r.text() };
};

import { readFileSync } from 'node:fs';
// Public page list: keep in step with src/data/pages.ts (project ids are read from the data file).
const projectIds = [...readFileSync(new URL('../src/data/projectsData.ts', import.meta.url), 'utf8').matchAll(/^\s{4}id: '(proj-[^']+)'/gm)].map((m) => m[1]);
const paths = ['', '/services', '/projects', '/pricing', '/about', '/contact', '/company-profile', '/brochure', ...projectIds.map((i) => `/projects/${i}`)];

for (const l of locales) {
  for (const p of paths) {
    const { status, html } = await get(`/${l}${p}`);
    const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    check('AC-1', `/${l}${p} is 200 with <h1> and body text in server HTML`, status === 200 && /<h1[\s>]/.test(html) && text.length > 400);
  }
}
check('AC-1', 'unknown locale /fr returns 404', (await get('/fr')).status === 404);

// --- AC-2: metadata, sitemap, robots ---
const site = (process.env.NEXT_PUBLIC_SITE_URL || base).replace(/\/$/, '');
const attr = (html, re) => (html.match(re) || [])[1] || '';
for (const l of locales) {
  for (const p of paths) {
    const { html } = await get(`/${l}${p}`);
    const title = attr(html, /<title>([^<]+)<\/title>/);
    const desc = attr(html, /<meta name="description" content="([^"]+)"/);
    const canonical = attr(html, /<link rel="canonical" href="([^"]+)"/);
    const hreflangs = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)"/g)].map((m) => m[1]).sort().join(',');
    const ok = title && desc && canonical === `${site}/${l}${p}` && hreflangs === 'en,es,nl,x-default';
    check('AC-2', `/${l}${p} has title, description, canonical and hreflang en/nl/es/x-default`, Boolean(ok));
  }
}
const sitemap = (await get('/sitemap.xml')).html;
check('AC-2', 'sitemap.xml lists every page in every locale', locales.every((l) => paths.every((p) => sitemap.includes(`<loc>${site}/${l}${p}</loc>`))));
check('AC-2', 'robots.txt references the sitemap', (await get('/robots.txt')).html.includes(`Sitemap: ${site}/sitemap.xml`));
check('AC-2', 'home has Organization JSON-LD', /application\/ld\+json[^>]*>[^<]*"@type":"Organization"/.test((await get('/en')).html));

process.exit(failed ? 1 : 0);
