# Highroller Mobile Detailing, demo website

Premium mobile detailing site for Myrtle Beach, SC. Next.js 14, Tailwind CSS, Framer Motion. Demo build, no backend, nothing is stored.

## Edit the content

Everything lives in one file: `config/site.js`. Name, phone, prices, towns, reviews, socials, colors, photos. Change it there and redeploy.

After you buy a real domain, update `SITE_URL` at the top of `config/site.js`. Every meta tag, sitemap entry and JSON-LD URL updates from that one constant.

## Deploy

Double-click `DEPLOY.bat`. It clears stale local folders and runs the Vercel CLI (already logged in on this PC). Vercel builds in the cloud.

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:3000

## Photos

All photos are in `public/images` as WebP. The "before" images used by the slider and the rub-to-clean canvas are simulated from real photos for the demo.
