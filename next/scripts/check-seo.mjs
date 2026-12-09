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

for (const l of locales) {
  const { status, html } = await get(`/${l}`);
  check('AC-1', `/${l} home is 200 with <h1> in server HTML`, status === 200 && /<h1[\s>]/.test(html));
}
check('AC-1', 'unknown locale /fr returns 404', (await get('/fr')).status === 404);

process.exit(failed ? 1 : 0);
