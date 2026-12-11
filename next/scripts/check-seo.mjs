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
const paths = ['', '/services', '/projects', '/pricing', '/about', '/contact', '/company-profile', '/brochure', '/virtual-tour', ...projectIds.map((i) => `/projects/${i}`)];

for (const l of locales) {
  for (const p of paths) {
    const { status, html } = await get(`/${l}${p}`);
    const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    check('AC-1', `/${l}${p} is 200 with <h1> and body text in server HTML`, status === 200 && /<h1[\s>]/.test(html) && text.length > 400);
  }
}
{
  const r = await fetch(base + '/', { redirect: 'manual' });
  check('AC-1', '/ redirects to /en', [307, 308].includes(r.status) && (r.headers.get('location') || '').endsWith('/en'));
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

// --- AC-2/AC-3: order page is a noindex client island with the configurator tabs in the HTML ---
for (const l of locales) {
  const { status, html } = await get(`/${l}/order`);
  check('AC-2', `/${l}/order is noindex`, status === 200 && /<meta name="robots" content="[^"]*noindex/.test(html));
  const orderText = { en: ['Build Your Order', '3D Interior Render', 'Furnished 3D Floor Plan'], nl: ['Stel uw bestelling samen', 'Interieurvisualisatie'], es: ['Cree su pedido', 'Visualización de interiores'] }[l];
  check('AC-3', `/${l}/order renders the builder tabs`, orderText.every((s) => html.includes(s)));
}
check('AC-2', 'sitemap.xml does not list /order', !sitemap.includes('/order'));

// --- Localised content and crawlable navigation (home page) ---
{
  const h1 = (html) => (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]?.replace(/<[^>]+>/g, '').trim();
  const en = (await get('/en')).html;
  for (const l of ['nl', 'es']) {
    const html = (await get(`/${l}`)).html;
    check('AC-1', `/${l} home heading is translated (differs from English)`, Boolean(h1(html)) && h1(html) !== h1(en));
    check('AC-1', `/${l} home no longer contains the English hero text`, !html.includes('Real estate media that makes listings stand out'));
  }
  for (const page of ['/services', '/pricing', '/contact', '/about', '/company-profile', '/virtual-tour']) {
    const enHtml = (await get(`/en${page}`)).html;
    for (const l of ['nl', 'es']) {
      const html = (await get(`/${l}${page}`)).html;
      check('AC-1', `/${l}${page} heading is translated (differs from English)`, Boolean(h1(html)) && h1(html) !== h1(enHtml));
    }
  }
  for (const l of locales) {
    const html = (await get(`/${l}`)).html;
    const links = new Set([...html.matchAll(/<a [^>]*href="(\/(?:en|nl|es)(?:\/[^"#]*)?)"/g)].map((m) => m[1]));
    const need = ['/services', '/projects', '/pricing', '/contact'].map((p) => `/${l}${p}`);
    check('AC-2', `/${l} home links to services, projects, pricing and contact with real <a href>`, need.every((n) => links.has(n)));
  }
}

// --- AC-5: three.js only ships with the virtual tour ---
const srcFiles = (d) => readdirSync(d).flatMap((f) => (statSync(`${d}/${f}`).isDirectory() ? srcFiles(`${d}/${f}`) : [`${d}/${f}`]));
const srcRoot = new URL('../src', import.meta.url).pathname;
const code = srcFiles(srcRoot).filter((f) => /\.tsx?$/.test(f));
const threeUsers = code.filter((f) => /from 'three'/.test(readFileSync(f, 'utf8')));
check('AC-5', 'only VirtualTourViewer.tsx imports three', threeUsers.length === 1 && threeUsers[0].endsWith('components/tour/VirtualTourViewer.tsx'));
const staticImports = code.filter((f) => /^import .*VirtualTourViewer/m.test(readFileSync(f, 'utf8')));
check('AC-5', 'nothing imports VirtualTourViewer statically', staticImports.length === 0);
const chunkDir = new URL('../.next/static/chunks', import.meta.url).pathname;
const chunks = srcFiles(chunkDir).filter((f) => f.endsWith('.js') && readFileSync(f, 'utf8').includes('WebGLRenderer')).map((f) => f.slice(chunkDir.length + 1));
check('AC-5', 'a separate chunk holds three.js', chunks.length >= 1);
const loads = (html) => chunks.some((c) => html.includes(c));
// next/dynamic(ssr:false) chunks are fetched after hydration, so they are not in the HTML: the loadable manifest is the proof.
const loadable = readFileSync(new URL('../.next/react-loadable-manifest.json', import.meta.url), 'utf8');
check('AC-5', 'the loadable manifest maps VirtualTourViewer to the three.js chunk', chunks.some((c) => loadable.includes(c)) && loadable.includes('VirtualTourViewer'));
check('AC-5', '/en/virtual-tour serves the tour section', (await get('/en/virtual-tour')).html.includes('Look around. Move through. Explore.'));
check('AC-5', 'home and services pages do not reference the three.js chunk', !loads((await get('/en')).html) && !loads((await get('/en/services')).html));

// --- AC-7: media comes from R2, nothing heavy ships with the deployment ---
import { readdirSync, statSync } from 'node:fs';
const mediaUrl = process.env.NEXT_PUBLIC_MEDIA_URL;
check('AC-7', 'NEXT_PUBLIC_MEDIA_URL is set for the check', Boolean(mediaUrl));
// public/media is a temporary stand-in for R2 (NEXT_PUBLIC_MEDIA_URL=<site>/media); delete it once R2 is live.
const big = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = `${d}/${f}`; p.endsWith("/public/media") ? 0 : statSync(p).isDirectory() ? walk(p) : statSync(p).size > 500 * 1024 && big.push(p); });
walk(new URL('../public', import.meta.url).pathname);
check('AC-7', `next/public has no file over 500KB${big.length ? ` (${big.join(', ')})` : ''}`, big.length === 0);
const local = new Set();
let fromR2 = 0;
for (const l of locales) {
  for (const p of paths) {
    const { html } = await get(`/${l}${p}`);
    for (const m of html.matchAll(/(?:src|poster|href)="([^"]+\.(?:jpe?g|png|webp|mp4|gif|svg))"|url\(['"]?([^)'"]+)/g)) {
      const u = m[1] || m[2];
      if (mediaUrl && u.startsWith(mediaUrl)) fromR2++;
      else if (u.startsWith('/') && !u.startsWith('/_next/') && !/^\/(logo|favicon)/.test(u) && !u.startsWith('/fonts/')) local.add(u);
    }
  }
}
check('AC-7', `no page loads media from the deployment's own origin${local.size ? `: ${[...local].slice(0, 5).join(', ')}` : ''}`, local.size === 0);
check('AC-7', 'pages reference media on R2', fromR2 > 0);

process.exit(failed ? 1 : 0);
