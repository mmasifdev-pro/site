# theCareLineMD — Website

Marketing website for theCareLineMD (medical billing, RCM, and healthcare software), built with **Next.js 15 (App Router) + React 19 + TypeScript**. Server-rendered, SEO-optimized, and statically prerendered.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Build & run production:

```bash
npm run build
npm start
```

## Configuration

Copy the example file and fill in real values. `.env.local` is git-ignored — put secrets there (or in your host's environment settings), never in `.env.example`.

```bash
cp .env.example .env.local
```

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Production domain for canonical URLs, sitemap, robots, Open Graph |
| `DATABASE_URL` | Postgres connection string — contact submissions are stored in the `submissions` table (created automatically) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | SMTP account that emails each new submission to the support inbox |

## Routes

| Path | Description |
|------|-------------|
| `/` | Home |
| `/services`, `/services/[slug]` | Billing/RCM services hub + 9 detail pages |
| `/software`, `/software/[slug]` | Software hub + 4 product pages (EHR, PMS, Patient Portal, CRM) |
| `/industries`, `/industries/[slug]` | Industries hub + 9 specialty pages |
| `/resources`, `/resources/[slug]` | Resource center + 6 articles |
| `/about`, `/contact` | About and contact (with query-preselected path: `/contact?need=billing`) |

All detail pages are prerendered at build time via `generateStaticParams`.

## SEO

- **Per-page metadata** — unique `<title>`, meta description, and canonical URL on every route (`generateMetadata`).
- **Open Graph + Twitter** cards site-wide, with a title template (`%s | theCareLineMD`).
- **Structured data (JSON-LD)** — `Organization`/`MedicalBusiness` + `WebSite` in the layout; `Service`, `SoftwareApplication`, `FAQPage`, and `Article` on the relevant detail pages.
- **`sitemap.xml`** and **`robots.txt`** generated automatically (`app/sitemap.ts`, `app/robots.ts`).
- Semantic HTML with real `<a>` links (crawlable), a single `<h1>` per page, and a proper `not-found` page.

## Deployment

**Vercel (recommended):** import the repo, set the environment variables above, deploy.

**Any Node host:** `npm run build && npm start`.

Static export (`output: "export"`) is **not** supported: the contact form posts to the server route `app/api/contact/route.ts`, which needs a Node runtime.

## Contact form

`POST /api/contact` validates the input (required fields, email format, length limits), drops bot submissions caught by a hidden honeypot field, rate-limits each IP to 5 submissions per 10 minutes, stores the submission in Postgres, then emails it. The rate limit is in memory, so on serverless hosts it applies per instance.

## Content

All marketing copy and the content model live in [`lib/data.ts`](lib/data.ts) (services, software, industries, resources). Ported verbatim from the original design; edit there to update copy.

## Notes before going live

- Replace the illustrative stats and bracketed `[Add ...]` placeholders (About page, home security section) with verified figures and real compliance documentation.
- Set real values in `lib/site.ts` — the phone number `(800) 555-0182` is a placeholder and also appears in the site's structured data.
