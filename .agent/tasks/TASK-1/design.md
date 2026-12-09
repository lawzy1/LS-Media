# Next.js landing site (SEO, EN/NL/ES) on Vercel (design)

Task: `TASK-1` · Status: approved (simplified) · Approved by: user, 2026-12-09 ("làm đơn giản nhất có thể")

## Intent

Rebuild the LS Media site (today a Vite SPA, `src/`, `server.ts`) in Next.js. It is a landing page, so the number of
visitors is the top priority: the public pages must be indexable and fast. Market: Europe, starting with the
Netherlands. Languages: English, Nederlands, Español. Deploy target chosen by the user: **Vercel (approach A)**.

## Goals, non-goals, anti-goals

- Goal: every public page has a real URL per language (`/en`, `/nl`, `/es`), HTML rendered on the server, with its own
  metadata, hreflang, sitemap and structured data.
- Goal: keep the interactive Build Your Order flow and the virtual tour working.
- Goal: pass Core Web Vitals despite 164MB of media in `public/`.
- Non-goal (this task): the four portals (client, staff, partner, admin), online payment, the unused Gemini config.
- Anti-goal: an interactive island (order builder, three.js tour) that slows the landing pages down.
- Anti-goal: the old Vite app is edited or broken before cutover.

## Constraints

- Hosting: Vercel, server region `fra1`. Firestore is not used by the new site in this task. Email: Resend over HTTP (no nodemailer).
- Media goes to Cloudflare R2 so Vercel bandwidth does not scale with traffic.

## Approaches

| Approach | Trade-off | Picked? |
|---|---|---|
| A. Vercel + Firebase + media on R2 | Easiest for Next.js, ISR, route handlers; Pro about $20/month; media must live outside Vercel | **Yes (user)** |
| B. Cloudflare Workers (OpenNext) + R2 | Cheapest at scale; `firebase-admin` and `nodemailer` do not run, less mature | No |
| C. EU VPS (Hetzner) + Docker + Cloudflare CDN | Cheap, full control; user runs the ops | No |

## Decided how

- Next.js App Router, TypeScript, Tailwind 4 (already used). New code lives in `next/` inside this repo; the Vite app is
  untouched until cutover (my call).
- `next-intl`, locale in the URL, default `en`, `/nl` suggested to visitors from the Netherlands, never forced (my call).
- Public pages are server components (static or ISR). `/order` is one client component tree, `noindex`, cart persisted in
  localStorage (my call).
- `VirtualTourViewer` is loaded with `dynamic(..., { ssr: false })`.
- Simplest version, per user: order and inquiry are route handlers (`app/api/...`) that validate input and send one
  email to the studio through Resend. No database write, no `firebase-admin`, no Turnstile (honeypot field only).
  Firestore and bot protection are added later if needed. The user already has Resend, Vercel, Cloudflare R2 and a domain.
- Existing data (`src/data/*`, `src/config/*`) is reused as the content source; copy translated strings per locale.
- Phases: 1 scaffold, i18n, layout; 2 public pages and SEO (metadata, sitemap, robots, hreflang, JSON-LD); 3 media to
  R2 and `next/image`; 4 order flow and API handlers; 5 virtual tour, analytics (Cloudflare beacon), Lighthouse pass,
  Vercel deploy and preview; 6 later and out of this task: portals, payment, cutover of the production domain.

## Left to the builder

Component split, exact JSON-LD types per page, image sizes, Firestore security rules for server-written orders.

## Sources

- `src/App.tsx:39-90` state-based routing via `mockStore.currentRoute`.
- `src/context/LanguageContext.tsx:3` languages EN/NL/ES, client-side only.
- `src/pages/public/OrderPage.tsx:52`, `src/components/order/OrderCheckoutStep.tsx:44-61` cart state, `submitOrder()`;
  payment text "Proforma Invoice / SEPA / Stripe after file check" (line 340).
- `server.ts:124-300` inquiry/email API (Resend or SMTP).
- `src/components/tour/VirtualTourViewer.tsx` only three.js user.
- `public/` 211MB (164MB assets, 47MB virtual-tour). Knowledge sources: none declared (`james-time sources`).

## Acceptance criteria (mirrored in task_spec.yaml)

Proposed from the conversation; the user confirms or edits them.
- AC-1: each public page loads at `/en/...`, `/nl/...`, `/es/...` with its content already in the server HTML.
- AC-2: each page has its own title, description, canonical and hreflang for the three languages; `sitemap.xml` and
  `robots.txt` list them; `/order` is `noindex`.
- AC-3: a visitor can build an order and submit it; the studio gets it by email; invalid input is rejected.
- AC-4: the contact form sends the email; if email is not configured the visitor sees an error, never a false success.
- AC-5: the virtual tour opens on its page and does not load on other pages.
- AC-6: home page on mobile meets Core Web Vitals "good" (LCP, INP, CLS) in Lighthouse on a Vercel preview (thresholds are
  the standard Google ones).
- AC-7: media is served from R2, not from the Vercel deployment.
