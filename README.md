# HighRoller Mobile Detailing - Demo Website

Premium mobile detailing website serving Myrtle Beach, SC.

Built with Next.js 14, Tailwind CSS, and Framer Motion. This is a frontend-only demo build with no backend infrastructure. Booking interactions route directly via client-side links, so no user data is stored.

## Configuration & Content

All business content and branding are managed from a single central file at `config/site.js`:

* Business details: name, phone number, operating hours, service towns, and social links
* Pricing models, service packages, and add-ons
* Customer reviews and local business details
* Media asset routing for galleries, before/after sliders, and rub-to-clean components
* `SITE_URL` constant driving all dynamic meta tags, sitemaps, canonical link tags, and JSON-LD structured data

Update `SITE_URL` in `config/site.js` after linking a custom production domain to ensure all SEO tags point to the live URL.

## Deploy

1. Run `DEPLOY.bat` (requires active Vercel CLI session).
   * Clears local build caches (`.next`) and stale modules.
   * Triggers cloud compilation via `npx vercel --prod --yes`.

## Local Development

```bash
npm install
npm run dev
```
Then open http://localhost:3000

## Media & Assets
All image assets are stored in public/images in WebP format.
* Before-and-after image sets and rub-to-clean canvas elements use simulated WebP placeholders for demo purposes.
* Replace placeholder files with real WebP photos maintaining the existing naming convention, or update file paths inside config/site.js.
