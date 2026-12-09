---
taskId: TASK-1
run: "001"
summary: >-
  Create a new Next.js 15 App Router site in next/ with next-intl (/en /nl /es), server-rendered public pages ported from
  the Vite app's data, SEO metadata/sitemap/robots, media on Cloudflare R2, order and contact handled by two Resend
  route handlers, the order builder as a noindex client island, and the three.js tour loaded dynamically.
filesToChange:
  - path: next/package.json
    operation: CREATE
    reason: "AC-1: Next.js 15, next-intl, Tailwind 4, vitest; scripts build, check-seo, test"
    symbolsRemoved: []
  - path: next/src/i18n/routing.ts
    operation: CREATE
    reason: "AC-1, AC-2: locales en, nl, es; default en; locale in the URL"
    symbolsRemoved: []
  - path: next/src/app/[locale]/layout.tsx
    operation: CREATE
    reason: "AC-1: shared header, footer, html lang per locale"
    symbolsRemoved: []
  - path: next/src/app/[locale]/page.tsx
    operation: CREATE
    reason: "AC-1, AC-6: home page, server component"
    symbolsRemoved: []
  - path: next/src/app/[locale]/[...pages]/page.tsx
    operation: CREATE
    reason: "AC-1: services, projects, pricing, about, contact, company profile, brochure pages"
    symbolsRemoved: []
  - path: next/src/lib/seo.ts
    operation: CREATE
    reason: "AC-2: buildMetadata(locale, path) gives title, description, canonical, hreflang"
    symbolsRemoved: []
  - path: next/src/app/sitemap.ts
    operation: CREATE
    reason: "AC-2: sitemap listing every page in every locale"
    symbolsRemoved: []
  - path: next/src/app/robots.ts
    operation: CREATE
    reason: "AC-2: robots.txt with sitemap link"
    symbolsRemoved: []
  - path: next/src/lib/media.ts
    operation: CREATE
    reason: "AC-7: media(path) returns the R2 URL"
    symbolsRemoved: []
  - path: next/scripts/upload-media.mjs
    operation: CREATE
    reason: "AC-7: upload public media to R2"
    symbolsRemoved: []
  - path: next/src/app/api/inquiries/route.ts
    operation: CREATE
    reason: "AC-4: contact form to Resend, honest errors"
    symbolsRemoved: []
  - path: next/src/app/api/orders/route.ts
    operation: CREATE
    reason: "AC-3: validate order and email it to the studio"
    symbolsRemoved: []
  - path: next/src/app/[locale]/order/page.tsx
    operation: CREATE
    reason: "AC-2, AC-3: noindex order page hosting the client builder"
    symbolsRemoved: []
  - path: next/src/components/order/OrderBuilder.tsx
    operation: CREATE
    reason: "AC-3: client component, port of src/components/order/* and OrderCartContext, cart in localStorage"
    symbolsRemoved: []
  - path: next/src/app/[locale]/virtual-tour/page.tsx
    operation: CREATE
    reason: "AC-5: loads the tour with dynamic(ssr:false)"
    symbolsRemoved: []
  - path: next/scripts/check-seo.mjs
    operation: CREATE
    reason: "AC-1, AC-2, AC-5, AC-6, AC-7: post-build checks over .next output and Lighthouse on the preview"
    symbolsRemoved: []
  - path: next/tests/api.test.ts
    operation: CREATE
    reason: "AC-3, AC-4: handler tests with a mocked Resend"
    symbolsRemoved: []
filesToRead:
  - src/App.tsx
  - src/data/projectsData.ts
  - src/data/serviceDetailsData.ts
  - src/config/orderConfig.ts
  - src/context/OrderCartContext.tsx
  - src/components/tour/VirtualTourViewer.tsx
  - server.ts
estimatedTestAdditions: 12
breakingChange: false
---

# Next.js landing site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use james-harness:subagent-driven-development (recommended) or james-harness:executing-plans to implement this plan task-by-task, after `james-time check-approved` passes. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Next.js site in `next/` serving the public LS Media pages in en, nl, es with full SEO, working order and contact, on Vercel.

**Architecture:** App Router, `[locale]` segment via next-intl. Public pages are server components reading the existing data files copied into `next/src/data`. Order builder is the only large client island. Two route handlers send mail with Resend; no database. Media is referenced through `media()` and lives on R2.

**Tech Stack:** Next.js 15, React 19, TypeScript, next-intl, Tailwind 4, Resend (`resend` package), vitest.

**Spec:** `.agent/tasks/TASK-1/task_spec.yaml` and `.agent/tasks/TASK-1/design.md`

## Global Constraints

- Deploy on Vercel, region `fra1`. Languages: en (default), nl, es, locale in the URL.
- No database in this task; orders and inquiries go by email via Resend (`RESEND_API_KEY`, `ADMIN_NOTIFICATION_EMAIL`).
- Media on Cloudflare R2, base URL in `NEXT_PUBLIC_MEDIA_URL`.
- The Vite app (`src/`, `server.ts`, `firestore.rules`) is not modified.

## Review Focus

- Unknown locale (`/fr/...`): 404, not a crash. Tested in Task 1.
- Order with zero items or negative quantity: rejected (400). Task 5.
- Contact form with a filled honeypot field: answered 200 but no email sent. Task 5.
- Resend down or key missing: handler returns `success:false` with an error code, never `success:true`. Task 5.
- Missing translation key in nl/es: falls back to en text, not a raw key. Task 2.

---

### Task 1: Scaffold, i18n, layout

**Files:** Create `next/package.json`, `next/next.config.ts`, `next/src/i18n/routing.ts`, `next/src/middleware.ts`, `next/src/app/[locale]/layout.tsx`, `next/src/app/[locale]/page.tsx` (placeholder), `next/scripts/check-seo.mjs`.

**Interfaces:**
- Produces: `routing = { locales: ['en','nl','es'], defaultLocale: 'en' }`; `check-seo.mjs <baseUrl|dir>` exits non-zero on any failed check and prints each check prefixed with its AC id.

- [ ] **Step 1:** In `next/`, create the app with `npx create-next-app@latest . --ts --tailwind --app --src-dir --no-eslint`, add `next-intl`, `resend`, `vitest`. Set `scripts`: `build`, `test: vitest run`, `check-seo: node scripts/check-seo.mjs`.
- [ ] **Step 2:** Write `check-seo.mjs` first with checks `AC-1: /en,/nl,/es home HTML contains <h1>` and `unknown locale /fr returns 404`. Run `npm run build && npm start &` then `npm run check-seo http://localhost:3000`. Expected: FAIL.
- [ ] **Step 3:** Implement routing, middleware (next-intl, locale prefix `always`, no forced redirect by IP), layout with `<html lang={locale}>` and header/footer ported from `src/components/layout`, and a home placeholder with an `<h1>`.
- [ ] **Step 4:** Re-run the check. Expected: PASS.
- [ ] **Step 5:** Commit `feat(TASK-1): scaffold next app with i18n`.

### Task 2: Public pages (server components)

**Files:** Create `next/src/data/*` (copied from `src/data/projectsData.ts`, `serviceDetailsData.ts`, `pricingConfig.ts`, `brandConfig.ts`), `next/messages/{en,nl,es}.json`, `next/src/app/[locale]/page.tsx`, `next/src/app/[locale]/[...pages]/page.tsx`.

**Interfaces:**
- Consumes: `routing` (Task 1).
- Produces: `const PAGES: { path: string; titleKey: string }[]` exported from `next/src/data/pages.ts`, used by Tasks 3 and 4. Paths: `/`, `/services`, `/services/[slug]`, `/projects`, `/projects/[id]`, `/pricing`, `/about`, `/contact`, `/company-profile`, `/brochure`.

- [ ] **Step 1:** Extend `check-seo.mjs`: for every `PAGES` entry and locale, GET it and assert an `<h1>` and non-empty body text (AC-1); assert a missing nl key shows en text. Run; expect FAIL.
- [ ] **Step 2:** Port each page from `src/pages/public/*` as a server component. Replace `mockStore` routing with `<Link>` from next-intl. Keep client-only widgets (before/after sliders, filters) as small `'use client'` leaf components. Use `generateStaticParams` for services and projects so they are prebuilt.
- [ ] **Step 3:** Fill `en.json` from the existing English strings; copy keys to `nl.json`/`es.json` translated; configure next-intl `getMessageFallback`/merge with `en` so gaps fall back to English.
- [ ] **Step 4:** Re-run the check. Expected: PASS for 3 locales × all pages.
- [ ] **Step 5:** Commit `feat(TASK-1): port public pages`.

### Task 3: SEO

**Files:** Create `next/src/lib/seo.ts`, `next/src/app/sitemap.ts`, `next/src/app/robots.ts`; modify pages from Task 2 to export `generateMetadata`.

**Interfaces:**
- Produces: `buildMetadata(locale: Locale, path: string, opts?: { title?: string; description?: string; noindex?: boolean }): Metadata` returning `title`, `description`, `alternates.canonical`, `alternates.languages` (en, nl, es, `x-default`→en).

- [ ] **Step 1:** Add checks: each page has `<title>`, meta description, `rel=canonical`, three `hreflang` links plus `x-default` (AC-2); `/sitemap.xml` contains every `PAGES` URL in all locales; `/robots.txt` references the sitemap; `/en/order` has `noindex`. Run; expect FAIL.
- [ ] **Step 2:** Implement `buildMetadata`, call it from every page's `generateMetadata`, implement `sitemap.ts` from `PAGES` × locales with `NEXT_PUBLIC_SITE_URL`, and `robots.ts`. Add an `Organization` JSON-LD in the layout and `Service` JSON-LD on service pages.
- [ ] **Step 3:** Re-run. Expected: PASS.
- [ ] **Step 4:** Commit `feat(TASK-1): seo metadata sitemap robots`.

### Task 4: Media on R2

**Files:** Create `next/src/lib/media.ts`, `next/scripts/upload-media.mjs`; modify `next/next.config.ts`; use `next/image` in pages.

**Interfaces:**
- Produces: `media(path: string): string` returning `${NEXT_PUBLIC_MEDIA_URL}/${path}`, throwing if the env var is unset in production.

- [ ] **Step 1:** Add check (AC-7): every `<img src>`, `<video src>` and `<source src>` in the built pages starts with `NEXT_PUBLIC_MEDIA_URL`; `next/public` contains no file larger than 500KB. Run; expect FAIL.
- [ ] **Step 2:** `upload-media.mjs`: upload the repo's `public/assets`, `public/virtual-tour`, `public/fonts` to the R2 bucket with the S3 API (`@aws-sdk/client-s3`), skipping existing keys. Replace local paths in the ported data files with `media(...)`. Allow the R2 host in `next.config.ts` `images.remotePatterns`. Large JPGs get `next/image` with `sizes`; hero video gets `preload="metadata"` and the existing poster.
- [ ] **Step 3:** Run the upload, rebuild, re-run the check. Expected: PASS.
- [ ] **Step 4:** Commit `feat(TASK-1): serve media from r2`.

### Task 5: Order and inquiry handlers

**Files:** Create `next/src/app/api/inquiries/route.ts`, `next/src/app/api/orders/route.ts`, `next/tests/api.test.ts`.

**Interfaces:**
- Produces: `POST /api/inquiries` body `{customerName, email, company?, phone?, services?, message?, website?}` (`website` is the honeypot) and `POST /api/orders` body `{customer: {name, email, address}, items: {id: string; qty: number}[], delivery: string}`. Both return `{ success: boolean; error?: 'INVALID_INPUT' | 'EMAIL_NOT_CONFIGURED' | 'EMAIL_DELIVERY_FAILED' }`; 400 for `INVALID_INPUT`.

- [ ] **Step 1:** Write tests in `api.test.ts`, names containing the AC id, resend mocked:
  - `AC-4 inquiry sends one email to ADMIN_NOTIFICATION_EMAIL with replyTo = customer email`
  - `AC-4 missing RESEND_API_KEY returns success false EMAIL_NOT_CONFIGURED`
  - `AC-4 resend failure returns success false EMAIL_DELIVERY_FAILED`
  - `AC-4 honeypot filled returns 200 and sends nothing`
  - `AC-3 order with items sends one email listing every item`
  - `AC-3 empty items, qty <= 0 or bad email returns 400 INVALID_INPUT and sends nothing`
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement both handlers by hand-written validation (no schema library), port the email text from `server.ts:152-230`. Use the `resend` client; read env at request time.
- [ ] **Step 4:** Run `npm test`. Expected: all PASS.
- [ ] **Step 5:** Commit `feat(TASK-1): order and inquiry handlers`.

### Task 6: Order builder island

**Files:** Create `next/src/app/[locale]/order/page.tsx`, `next/src/components/order/*` (ported), `next/src/config/orderConfig.ts` (copied).

**Interfaces:**
- Consumes: `POST /api/orders` (Task 5), `buildMetadata(..., { noindex: true })` (Task 3).

- [ ] **Step 1:** Add check: `/en/order` returns 200 with `noindex` and the configurator tabs in the HTML (AC-2, AC-3). Run; expect FAIL.
- [ ] **Step 2:** Port `OrderPage`, configurators, cart sidebar, checkout and confirmation as `'use client'` files; port `OrderCartContext` with the cart persisted in `localStorage`; checkout `submitOrder()` calls `fetch('/api/orders')` and shows the returned error text on failure. Drop `mockStore`.
- [ ] **Step 3:** Re-run check, then add an item and submit against the dev server with `RESEND_API_KEY` set; confirm the studio email arrives.
- [ ] **Step 4:** Commit `feat(TASK-1): order builder island`.

### Task 7: Virtual tour and analytics

**Files:** Create `next/src/app/[locale]/virtual-tour/page.tsx`, `next/src/components/tour/VirtualTourViewer.tsx` (copied); modify layout for the Cloudflare beacon.

- [ ] **Step 1:** Add check (AC-5): `three` is imported only in `VirtualTourViewer.tsx`; the tour page uses `dynamic(() => import(...), { ssr: false })`; no `<script>` on `/en` references the tour chunk. Run; expect FAIL.
- [ ] **Step 2:** Implement the page and the copy; tour images through `media()`. Add the Cloudflare Web Analytics script from `NEXT_PUBLIC_CLOUDFLARE_BEACON_TOKEN` in the layout, only when set.
- [ ] **Step 3:** Re-run. Expected: PASS.
- [ ] **Step 4:** Commit `feat(TASK-1): virtual tour and analytics`.

### Task 8: Deploy preview and performance

**Files:** Modify `next/scripts/check-seo.mjs`; create `next/vercel.json`.

- [ ] **Step 1:** `vercel.json` with `{"regions": ["fra1"]}`. Set env vars in Vercel (`RESEND_API_KEY`, `ADMIN_NOTIFICATION_EMAIL`, `NEXT_PUBLIC_MEDIA_URL`, `NEXT_PUBLIC_SITE_URL`, beacon token). Root directory in Vercel project: `next`.
- [ ] **Step 2:** Push the branch; Vercel builds a preview. Run `npx lighthouse <preview>/en --preset=mobile --only-categories=performance`; assert LCP < 2.5s, CLS < 0.1 and TBT < 200ms (INP proxy) (AC-6). Fix the biggest offenders (hero video poster priority, font `display: swap`) until it passes.
- [ ] **Step 3:** Run `npm run check-seo <preview>`. Expected: every AC check PASS.
- [ ] **Step 4:** Commit `chore(TASK-1): vercel config and performance pass`. Domain cutover is out of scope.
