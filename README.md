# Logicward Agency Website

The Logicward website is a Next.js App Router application for presenting the agency's services, solutions, industries, reference work, insights, and contact information. Page content is maintained in typed modules; shared presentation and interaction components live separately from route modules.

## Technology stack

Versions below are verified against the application lockfile and installed dependencies:

- Next.js 16.4.6 with the App Router
- React and React DOM 19.3.0
- TypeScript 5.9.3
- Tailwind CSS 4.3.3 with `@tailwindcss/turbopack` 4.3.3
- Lucide React 1.72.0
- ESLint 9.39.5

Next.js 16 requires Node.js `>=20.9.0`. The project was last checked with Node.js 22.18.0 and npm 10.9.3.

## Repository structure

```text
app/                 Route pages, shared layout, metadata, robots and sitemap
components/          Shared layout, homepage, contact, SEO and content UI
lib/data/            Typed service, solution, industry, work and insight content
lib/site-config.ts   Brand, canonical URL, contact, social and navigation settings
public/              Static images and other public assets
components/services/  Reusable service-image and service-directory UI
docs/                Supplemental project notes
api/                 Express contact API and SMTP email templates
*.md                 Product, design, architecture, process and engineering docs
```

## Service image integration

The project contains 24 service-related JPEG files in `public/`. The original Pexels filenames and files are preserved; this implementation does not rename or replace source assets.

The service image configuration is maintained in:

- `lib/data/service-images.ts` - category, detail-category and supporting-image mappings, alt text, crop position and hero/supporting placement
- `components/services/ServiceCategoryImage.tsx` - reusable Next.js `<Image>` wrapper for service-category visuals

The mapping uses existing service category identifiers and slugs. Primary category heroes use one mapping per category, while supporting assets are separate and are not forced into unrelated categories. The SEO category uses `pexels-tobias-dziuba-319638-942331.jpg` as the primary hero and `pexels-tobias-dziuba-319638-907610.jpg` only as an SEO supporting image. Mobile application category pages do not use a forced generic image.

Images are integrated into existing service category heroes, representative service detail hero layouts, the service directory category headers, and the homepage category showcase. Service descriptions, routes and route counts are unchanged.

### Image display conventions

- Category hero containers use an approximately 16:9 aspect ratio
- Detail and supporting containers use an approximately 4:3 aspect ratio where the existing layout allows it
- Directory and category thumbnails use compact aspect-ratio containers instead of fixed image height
- Images use `fill`, `object-cover`, and configured `objectPosition` values
- Images stay inside rounded containers with existing brand borders and surface colors
- Original JPEG quality is preserved; no image derivatives replace the source files

The implementation uses `next/image` with responsive `sizes` values. Category and detail above-the-fold images use priority loading only where they are the main hero visual; directory and homepage category images remain lazy-loaded below the fold.

At 320px through 1920px viewport widths, image containers use percentage or parent-sized widths and avoid fixed oversized dimensions. Existing mobile, tablet and desktop grid behavior controls stacking and alignment, so images do not create horizontal overflow or layout distortion.

The public asset naming convention is descriptive Pexels-style naming, for example `pexels-{photographer}-{photo-id}.jpg`. No new route or image filename is generated from a service title.

## Installation

Install the frontend dependencies from the repository root and the API dependencies from `api/`.

```bash
npm ci
cd api
npm ci
cd ..
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for local development.

## Environment variables

The website's contact form posts to the Express API and sends an email notification plus an automatic receipt confirmation through SMTP. Local, ignored environment files are used:

- Root `.env.local`: set `NEXT_PUBLIC_CONTACT_API_URL=http://127.0.0.1:3001/hcgi/api/contact`.
- For newsletter delivery, set `NEXT_PUBLIC_NEWSLETTER_API_URL=http://127.0.0.1:3001/hcgi/api/newsletter`.
- Optional analytics is environment-gated: set `NEXT_PUBLIC_GA4_ID` or `NEXT_PUBLIC_GTM_ID` only after approval and any required consent implementation.
- `api/.env`: set `PORT`, `CORS_ORIGIN`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `MAIL_TO`.
- For persistent newsletter storage, set `NEWSLETTER_DATABASE_PATH` to a writable, persistent path in production.

For Gmail SMTP, use `smtp.gmail.com`, port `465`, the Gmail address as `SMTP_USER`, and a Google app password as `SMTP_PASS` (requires Google 2-Step Verification). Do not use or commit an account password. `MAIL_TO` is set to `moizali.azt@gmail.com`; the same address is published as the contact email. The checked-in `.gitignore` ignores `.env*` files. Configure these values independently in the deployment environment; never commit real credentials.

Start the API in a second terminal:

```bash
cd api
npm run dev
```

The API health endpoint is `http://127.0.0.1:3001/hcgi/api/health`. If SMTP credentials are absent, it logs that email delivery is disabled and the contact endpoint returns an explicit configuration error rather than claiming success. No database or analytics integration is configured.

## Development and validation commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |
| `npm run build` | Create a production build |
| `npm start` | Serve an existing production build |

There is no test script in `package.json`.

## Supplemental features

- `/careers` publishes no active vacancies unless recruitment is confirmed.
- Verified testimonial content is intentionally not rendered because `lib/data/testimonials.ts` is empty.
- Newsletter requests are sent through the Express API and configured SMTP provider. An operator or mailing provider must maintain the actual subscriber list; the website does not claim database storage or mailing-list enrollment.
- Newsletter subscriptions are stored in a local SQLite database through `api/src/utils/newsletter-db.js`. The success response is based on actual database storage; SMTP is optional and does not determine whether the subscription was stored.
- GA4 and GTM remain inactive without approved environment IDs. Conversion events are data-layer events only and do not create tracking until a loader is configured.

## Production build and deployment

```bash
npm ci
npm run build
npm start
```

Deploy the application repository root to a host that supports the Next.js App Router and the Node.js version required by Next.js 16. The project is not configured as a static export; use a compatible Next.js server or managed Next.js runtime. Select and configure a hosting provider, domain, and HTTPS setup as part of deployment. No provider-specific settings or credentials are present in this repository.

## Performance configuration

- Next.js image optimization serves AVIF/WebP where supported and uses explicit device and image size sets.
- Optimized images retain the existing source files in `public/`; source JPEGs are not overwritten.
- Image derivatives use a seven-day minimum cache TTL in `next.config.ts`.
- The monospace font is loaded only where used and is not preloaded globally.
- Static and data pages remain pre-rendered or statically generated where possible.
- Contact submissions, newsletter subscriptions, consent preferences, and analytics remain dynamic browser/API flows and are not cached as user data.

## Important implementation notes

- `/company` and `/work` are the primary company and work routes. `/about` and `/portfolio` remain compatible aliases.
- Content is drawn from `lib/data/`; canonical URLs and agency configuration are in `lib/site-config.ts`.
- The contact form sends consented inquiries by email through the Express API. The API does not write submissions to a database; SMTP and recipient mailboxes process and retain messages under their own policies.
- Reference implementations and demonstrations are not claims of client engagements or measured outcomes.
- Verify legal identity, contact channels, location, social profiles, and any public service claims before launch.
- See [Memory.md](./Memory.md) for verified route, sitemap, build, and browser-check counts. Build-generated pages, sitemap URLs, and browser-tested URLs are distinct measurements.

## Documentation governance

Resolve documentation conflicts in this order:

1. [Prd.md](./Prd.md) — product requirements and scope
2. [Design.md](./Design.md) — visual identity and design system
3. [Architecture.md](./Architecture.md) — technical architecture
4. [Rules.md](./Rules.md) — engineering, content, and integrity standards
5. [Websiteflow.md](./Websiteflow.md) — navigation and user journeys
6. [Phases.md](./Phases.md) — client delivery methodology
7. [Memory.md](./Memory.md) — verified implementation history
8. [README.md](./README.md) — developer onboarding
9. [AGENTS.md](./AGENTS.md) — framework-specific agent guidance

Verify implementation details against the source and lockfile. Preserve the Next.js-specific guidance in `AGENTS.md` unless it conflicts with verified current framework documentation.
