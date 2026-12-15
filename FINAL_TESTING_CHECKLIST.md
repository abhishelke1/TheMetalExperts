# Final Pre-Launch Testing Checklist — THE METAL EXPERTS

Use this checklist before directing Google Ads or public traffic to the live domain.

## 1. Visual & Multilingual Verification
- [ ] Switch language across **EN**, **मराठी**, and **हिन्दी** from the header and confirm navigation, hero copy, all 8 service pages, project gallery, forms, validation errors, and footer switch cleanly.
- [ ] Confirm Devanagari Marathi & Hindi headings do not clip top/bottom vowel matras across mobile (`360px`) and desktop (`1280px+`).
- [ ] Confirm brand name (`THE METAL EXPERTS`) and phone number (`+91 9579492852`) remain untranslated and consistent.

## 2. WhatsApp & Phone Conversions
- [ ] Click the home WhatsApp button, Service Page WhatsApp, Project Page WhatsApp, and Dealer WhatsApp links.
- [ ] Verify every link opens `https://wa.me/919579492852?text=...` with properly URL-encoded service-specific text in the active language.
- [ ] Tap `tel:+919579492852` on an Android/iOS mobile device to confirm native dialer trigger.

## 3. Forms & Validation
- [ ] Submit Quote Request with empty fields → confirm inline field errors appear in the active language.
- [ ] Submit Quote Request with invalid phone (<10 digits) or oversized image (>5 MB, with uploads enabled) → confirm validation rejects cleanly.
- [ ] Verify Formspree submission succeeds (once `VITE_FORMSPREE_QUOTE_ENDPOINT` is configured) OR verify the honest WhatsApp pre-filled fallback button carries every entered field into WhatsApp.
- [ ] Repeat checks on the Dealer & Contractor Partnership form (`/partnerships`).

## 4. SEO & Technical Checks
- [ ] Verify `/sitemap.xml` and `/robots.txt` load with HTTP 200 on the deployed domain.
- [ ] View page source (`Ctrl+U` / `curl`) on `/en/services/custom-gates`, `/mr/services/custom-gates`, `/hi/services/custom-gates`, and `/en/nashik/steel-gates` to verify pre-rendered page content, `<title>`, `<meta name="description">`, `canonical`, `hreflang`, Open Graph tags, and `LocalBusiness` JSON-LD.
- [ ] Paste a project detail link into WhatsApp to verify the `og-default.jpg` preview card renders properly.

## 5. Responsive, Accessibility & Performance
- [ ] Test at `360px` (Android mobile), `390px` (iPhone), `768px` (tablet), and `1440px` (desktop) with zero horizontal scroll overflow.
- [ ] Tab through header links, language switcher, mobile menu toggle, gallery filter buttons, and form inputs using keyboard only to verify visible focus indicators.
- [ ] Run Google Lighthouse (Mobile & Desktop) after replacing illustrative images with compressed `.webp` photographs to verify Performance, Accessibility, Best Practices, and SEO scores.
