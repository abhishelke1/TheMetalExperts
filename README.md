# THE METAL EXPERTS — Official Website

Production React + Vite + Tailwind CSS website for **THE METAL EXPERTS**, a metal and aluminium fabrication and welding business in Nashik, Maharashtra, India led by **Mr. Gokul Borade**.

## Business Details
- **Business Name**: THE METAL EXPERTS
- **Tagline**: Metal & Aluminium Fabricator (`Welding · Fabrication · Excellence`)
- **Location**: Nashik, Maharashtra, India
- **Phone / WhatsApp**: `+91 9579492852`
- **Email**: `boradegokul154@gmail.com`
- **Instagram**: [@the_metalexperts](https://www.instagram.com/the_metalexperts/)

## Key Features
- **Trilingual Support (`/en`, `/mr`, `/hi`)**: Complete English, Marathi, and Hindi localization with `hreflang` alternates and pre-rendered page content and SEO metadata.
- **8 Fabrication Services**: Dedicated directory and individual service pages (`industrial-sheds`, `safety-doors`, `metal-stands`, `custom-gates`, `grill-windows`, `railing-works`, `sliding-windows`, `solar-panel-installation`).
- **Illustrative Design Gallery & Customer Segments**: Filterable gallery, project detail views, Residential, Commercial & Industrial, Dealer & Contractor Partnerships, and Fabrication Guides.
- **6 Campaign Landing Pages**: Focused Google Ads landing routes under `/:lang/nashik/...`.
- **Direct Inquiry Channels**: Validated Quote Request and Partnership forms supporting Formspree endpoints plus pre-filled `mailto:boradegokul154@gmail.com` and `https://wa.me/919579492852` order links.

## Local Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` runs Vite and `scripts/postbuild-seo.mjs` to generate `114` localized static HTML pages, `sitemap.xml`, and `robots.txt` inside `dist/`.

## Documentation
- [NASHIK_SEO.md](./NASHIK_SEO.md) — Local search topics, launch steps and monthly enquiry review.
- [ASSET_REPLACEMENT_GUIDE.md](./ASSET_REPLACEMENT_GUIDE.md) — Generated image sources, approved project photos and curated Instagram embeds.
- [DEPLOYMENT_AND_ANALYTICS_GUIDE.md](./DEPLOYMENT_AND_ANALYTICS_GUIDE.md) — Vercel deployment, custom domain (`themetalexperts.in`), Formspree, GA4/GTM/Ads/Meta Pixel, and Google Search Console setup.
- [FINAL_TESTING_CHECKLIST.md](./FINAL_TESTING_CHECKLIST.md) — Pre-launch responsive, multilingual, form, and SEO verification checklist.
