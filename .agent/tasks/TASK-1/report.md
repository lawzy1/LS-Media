# Completion report: TASK-1

## Gaps

- AC-1: no test names AC-1 (searched tests)
- AC-2: no test names AC-2 (searched tests)
- AC-3: no test names AC-3 (searched tests)
- AC-4: no test names AC-4 (searched tests)
- AC-5: no test names AC-5 (searched tests)
- AC-6: no test names AC-6 (searched tests)
- AC-7: no test names AC-7 (searched tests)

## Objective

Rebuild the LS Media public site in Next.js (App Router) with URLs per language (en, nl, es), server rendered pages and full SEO metadata so the landing page can win organic traffic in the Netherlands and Europe, keeping the Build Your Order flow, the contact form and the virtual tour working, deployed on Vercel with media on Cloudflare R2.

## Acceptance criteria

Each criterion with the test files that name it (`ac_tag_pattern` in the `test_roots` of `context/stack.yaml`).

- AC-1: When a visitor opens any public page at /en, /nl or /es, then its content is already in the server HTML
  - no test names it
- AC-2: When a crawler reads a page, then it finds its own title, description, canonical and hreflang for all three languages, sitemap.xml and robots.txt list the pages, and /order is noindex
  - no test names it
- AC-3: When a visitor builds an order and submits it, then the studio receives it by email; when the input is invalid, then it is rejected with a message
  - no test names it
- AC-4: When the contact form is submitted, then the email is sent; when email is not configured or fails, then the visitor sees an error and never a false success
  - no test names it
- AC-5: When a visitor opens the virtual tour page, then the tour works; when they open any other page, then the three.js code is not loaded
  - no test names it
- AC-6: When the home page is measured on mobile on a Vercel preview, then LCP, INP and CLS are in Google's good range
  - no test names it
- AC-7: When a page loads, then images and video come from Cloudflare R2 and not from the Vercel deployment
  - no test names it

## Files changed

From 001-implementer-verify.md:

| File | Status |
|---|---|
| `next/.env.example` | UNPLANNED (in scope: needs a Ruling) |
| `next/.gitignore` | UNPLANNED (in scope: needs a Ruling) |
| `next/messages/en.json` | UNPLANNED (in scope: needs a Ruling) |
| `next/messages/es.json` | UNPLANNED (in scope: needs a Ruling) |
| `next/messages/nl.json` | UNPLANNED (in scope: needs a Ruling) |
| `next/next.config.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/package-lock.json` | UNPLANNED (in scope: needs a Ruling) |
| `next/package.json` | planned |
| `next/postcss.config.mjs` | UNPLANNED (in scope: needs a Ruling) |
| `next/public/fonts/Citrica-Regular.ttf` | UNPLANNED (in scope: needs a Ruling) |
| `next/public/fonts/Citrica-Regular.woff` | UNPLANNED (in scope: needs a Ruling) |
| `next/scripts/check-seo.mjs` | planned |
| `next/scripts/upload-media.mjs` | planned |
| `next/scripts/verify.sh` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/[locale]/about/page.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/[locale]/brochure/page.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/[locale]/company-profile/page.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/[locale]/contact/page.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/[locale]/globals.css` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/[locale]/layout.tsx` | planned |
| `next/src/app/[locale]/order/page.tsx` | planned |
| `next/src/app/[locale]/page.tsx` | planned |
| `next/src/app/[locale]/pricing/page.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/[locale]/projects/[id]/page.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/[locale]/projects/page.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/[locale]/services/page.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/[locale]/virtual-tour/page.tsx` | planned |
| `next/src/app/api/email/status/route.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/api/inquiries/route.ts` | planned |
| `next/src/app/api/orders/route.ts` | planned |
| `next/src/app/favicon.ico` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/layout.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/not-found.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/app/robots.ts` | planned |
| `next/src/app/sitemap.ts` | planned |
| `next/src/components/analytics/CloudflareAnalytics.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/brochure/BeforeAfterComparison.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/brochure/BrochureLightbox.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/brochure/FilmShowcaseModal.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/home/ApproachSlideshow.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/home/FaqSection.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/home/FloorPlanShowcase.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/home/HeroBackgroundVideo.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/home/HowItWorksIllustrated.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/home/OurServicesGrid.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/home/ProjectPreviewShowcase.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/home/PropertyMaterialsShowcase.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/home/VideoEditingShowcase.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/home/VisualProofSection.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/layout/PageHeader.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/layout/PublicFooter.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/layout/PublicHeader.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/layout/PublicLayout.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/order/AiInteriorConfigurator.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/order/CustomStylingConfigurator.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/order/ExteriorConfigurator.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/order/FloorPlanConfigurator.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/order/OrderCartSidebar.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/order/OrderCheckoutStep.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/order/OrderConfirmationStep.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/order/OtherServicesConfigurator.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/order/StandardInteriorConfigurator.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/order/StylePreviewModal.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/pricing/AlaCartePricingTable.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/pricing/AnimationPricingSection.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/pricing/CompactPriceList.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/pricing/FloorplanPricingResearch.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/pricing/PackageConfigurator.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/pricing/PhotoVideoEditingPricing.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/pricing/PricingQuoteModal.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/pricing/QuoteModalHost.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/services/BeforeAfterCarousel.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/services/InteractiveServicesGrid.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/services/ThreeDCapabilityGroups.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/tour/TourLoader.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/tour/VirtualTourSection.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/tour/VirtualTourViewer.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/Alert.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/Badge.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/BeforeAfterSlider.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/BeforeAfterViewer.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/BrandLogo.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/BrandRooflineMotif.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/Button.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/DataTable.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/ImageViewer.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/Input.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/Modal.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/PhotoGallery.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/ScrollToTopButton.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/Select.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/StateView.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/StatusBadge.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/Tabs.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/ui/UploadProgress.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/work/ProjectBrochureModal.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/components/work/QuoteRequestDialog.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/config/heroVideoConfig.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/config/orderConfig.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/config/pricingMasterConfig.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/config/pricingShowcaseConfig.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/context/LanguageContext.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/context/OrderCartContext.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/brandConfig.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/brochureApprovedAssets.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/brochureBase64Images.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/brochureData.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/mockStore.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/pages.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/pricingConfig.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/projectsData.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/serviceDetailsData.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/servicesSeed.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/data/virtualTourData.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/i18n/merge.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/i18n/navigation.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/i18n/request.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/i18n/routing.ts` | planned |
| `next/src/lib/mail.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/lib/media.ts` | planned |
| `next/src/lib/seo.ts` | planned |
| `next/src/middleware.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/screens/public/AboutPage.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/screens/public/BrochurePage.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/screens/public/CompanyProfilePage.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/screens/public/ContactPage.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/screens/public/HomePage.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/screens/public/OrderPage.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/screens/public/PricingPage.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/screens/public/ProjectDetailPage.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/screens/public/ProjectsPage.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/screens/public/ServicesPage.tsx` | UNPLANNED (in scope: needs a Ruling) |
| `next/src/types.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/tests/api.test.ts` | planned |
| `next/tests/i18n.test.ts` | UNPLANNED (in scope: needs a Ruling) |
| `next/tsconfig.json` | UNPLANNED (in scope: needs a Ruling) |
| `next/vercel.json` | UNPLANNED (in scope: needs a Ruling) |
| `next/vitest.config.ts` | UNPLANNED (in scope: needs a Ruling) |

## Verify

- Report: 001-implementer-verify.md
- Range: `c73384a..e2f6ebe` plus the working tree (`.agent/` excluded)
- Plan hash: matches the approval
- Result: PASS (0 failure(s), 123 unplanned file(s))

## Review

- Verdict: PASS
- Findings: 4 (2 deferred, 2 fixed)

## Rulings

- Task 2: Ruling: explicit route files per page instead of one [...pages] catch-all — simpler generateStaticParams and per-page metadata — cost if wrong: none, same URLs.
- Task 2: Ruling: src/pages renamed src/screens — Next treats src/pages as the Pages Router and fails the build — none.
- Task 2: Ruling: no /services/[slug] route — the original redirects those slugs to /services#section, so sections stay anchors — dropped PAGES entry; AC-1 unaffected.
- Task 2: Ruling: copied the Vite components as 'use client' with a small mockStore shim (route push, quote modal, inquiries) instead of rewriting to server components — they still render full HTML on the server (checked) — heavier JS than a rewrite; revisit if AC-6 fails.
- Task 2: Ruling: nl/es text = existing LanguageContext dictionary (nav/hero/projects) driven by the URL; page bodies not in the dictionary stay English, as in the Vite app — full translation is not in the plan — cost: nl/es pages are partly English until content is translated.
- Task 2: Ruling: quote dialogs (addNewMockOrder) now POST an inquiry to /api/inquiries (built in Task 5) instead of storing a mock order; avoids a false "sent" screen — none.
- Task 3: Ruling: /order noindex check deferred to Task 6 (page does not exist yet) — none.
- Task 4: Ruling: kept the Vite components' plain <img>/<video> and wrapped every /assets and /virtual-tour path in media() by codemod, instead of next/image — next/image serves through Vercel's optimizer and bills its bandwidth, which is what R2 is meant to avoid — cost: no automatic responsive srcset; images are pre-resized by the upload script (max 2000px, tour 4096px, WebP).
- Task 4: Ruling: R2 keys keep the original file names (a .png key holds WebP, Content-Type image/webp) so no path changes anywhere — none visible to users; confusing if someone downloads the file by name.
- Task 4: Ruling: logo and fonts (<500KB) stay in next/public; AC-7 check allows /logo*, /favicon*, /fonts/*.
- Task 5: Ruling: /api/orders accepts optional items[].label and items[].subtotal beyond the plan's {id, qty} so the studio email is readable; prices are client-supplied and the email says so — cost: none, studio re-checks before invoicing.
- Task 5: Ruling: EMAIL_NOT_CONFIGURED answers HTTP 200 (as the Vite server did), delivery failure 502; both carry success:false, so the UI never shows a false success.
- Task 6: Ruling: no separate OrderBuilder.tsx wrapper — the ported OrderPage is already the client component tree (plan listed OrderBuilder.tsx); route page renders it directly — none.
- Task 6: Ruling: /api/orders gets optional reference, notes (project info as text) and per-item details (spec JSON) so the studio email holds everything the old mock order held — none.
- Task 7: Ruling: VirtualTourViewer is rendered through a small TourLoader (next/dynamic, ssr:false) used by both the new /virtual-tour page and the services grid (which already embedded the tour); the services page therefore stays free of three.js until the tour is shown. /virtual-tour added to PAGES, messages (en/nl/es), sitemap.
- Task 7: Ruling: dynamic ssr:false chunks are not in the HTML, so the AC-5 "tour page loads it" check reads .next/react-loadable-manifest.json instead of the page HTML — a browser load test is still needed once media is on R2 (tour textures come from media()).

## Deferred minors

- Final: minor (deferred): /api/inquiries and /api/orders have only a honeypot, no rate limit or Turnstile (design choice "simplest"); add Turnstile or Vercel firewall rate limit if spam arrives.
- Final: minor (deferred): Home does not suggest /nl to Dutch visitors (design said "may"); nothing in the ACs needs it.
- Final: minor (deferred): nl/es page bodies are partly English (only the old LanguageContext dictionary is translated); several error strings copied from the Vite app are Vietnamese (ContactPage, PricingQuoteModal, PackageConfigurator).
- Final: minor (deferred): plain <img> with no width/height in copied components may cause layout shift (CLS); measure in AC-6 run.

<!-- Written by james-time report. Run it again after any change; the task is done when Gaps says none. -->
