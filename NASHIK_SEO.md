# Nashik SEO and enquiry tracking

## Before publishing

- Confirm the final domain with the owner. The current default is `https://themetalexperts.in`. Set `VITE_SITE_URL` in the production build environment and rebuild if it differs. Only use the live domain for indexing.
- Confirm the phone, email and actual service area with Gokul Borade. Edit `src/config/site.js` and matching contact text in the three translations. No exact workshop address or opening hours were supplied.
- Have the owner review the eight services and the gallery. Use approved job photos with a short description of what was actually supplied. Keep design examples labelled until then.
- Run `npm run build`. The build renders all languages, checks each title and canonical, looks for one H1 per page, verifies structured data types and checks internal links and image paths.
- Use the [deployment guide](./DEPLOYMENT_AND_ANALYTICS_GUIDE.md) to deploy the complete `dist` directory. Confirm the telephone link, WhatsApp recipient and email recipient on a phone. Check that a service-specific enquiry carries the chosen service.

## Search topics by page

These are starting topics for Nashik customers. Search volumes and current rankings have not been measured. English paths also have Marathi and Hindi equivalents under `/mr` and `/hi`.

| Page | Search topic | Content to keep current |
| --- | --- | --- |
| /en | Metal fabrication and welding in Nashik | Who does the work, service area, quote options |
| /en/services/custom-gates | Steel gate fabricator in Nashik | Sliding vs swing, openings, finish options |
| /en/services/industrial-sheds | Industrial shed fabrication in Nashik | Factory and warehouse spans, roof framing |
| /en/services/railing-works | Stainless steel railing in Nashik | Balcony and staircase designs, materials |
| /en/services/sliding-windows | Aluminium sliding windows in Nashik | Tracks, glass, mosquito mesh |
| /en/services/safety-doors | MS safety doors in Nashik | Ventilation, frame and lock options |
| /en/services/grill-windows | Window grill fabrication in Nashik | Flush and box grills |
| /en/services/metal-stands | Metal stands in Nashik | Equipment stands, dimensions, loads |
| /en/services/solar-panel-installation | Solar panel mounting structures in Nashik | Roof type, frame and installation scope |

Edit the corresponding service in `src/data/services.js` and the general page metadata in `src/data/pages.js`. Homepage copy is in `src/data/home.js`. Preserve existing URLs when updating a service. Use customer language in visible headings and descriptions. Add localities only when they help explain a real job, measurement visit or coverage question.

## After launch

1. Verify the live domain in Google Search Console. Submit the production `/sitemap.xml` and inspect the home page and a service page in each language. Check the [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
2. Have the owner verify or update their Google Business Profile with accurate contact details, hours, services, website and service area. Add original work photos and invite genuine customer feedback. [Google explains how local results are ranked](https://support.google.com/business/answer/7091?hl=en).
3. Monthly, compare the last 28 days with the previous 28 days. Record search queries, pages, impressions and clicks from Search Console. Check real calls, WhatsApp conversations, quote requests and jobs won with the business. A WhatsApp click only opens a draft.
4. Prioritise one improvement per review. If people see a page but rarely click, review its title and description against the query. If visits rise without enquiries, test the contact flow and add useful project details. Keep a dated note of the change and compare the next period.
5. Rebuild and redeploy after edits. [Google's SEO guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) explains how to make site content easier to understand. No specific search position is guaranteed.
