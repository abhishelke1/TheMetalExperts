/**
 * Central configuration for THE METAL EXPERTS.
 * Only verified business details are populated here.
 * All external service keys are driven by environment variables (see .env.example).
 */

export const SUPPORTED_LANGUAGES = ['en', 'mr', 'hi'];
export const DEFAULT_LANGUAGE = 'en';

export const LANGUAGE_LABELS = {
  en: { code: 'EN', nativeName: 'English', htmlLang: 'en', ogLocale: 'en_IN' },
  mr: { code: 'मराठी', nativeName: 'मराठी', htmlLang: 'mr', ogLocale: 'mr_IN' },
  hi: { code: 'हिन्दी', nativeName: 'हिन्दी', htmlLang: 'hi', ogLocale: 'hi_IN' },
};

export const BUSINESS = {
  name: 'THE METAL EXPERTS',
  shortMark: 'TME',
  tagline: 'Metal & Aluminium Fabricator',
  positioning: 'Welding · Fabrication · Excellence',
  owner: 'Mr. Gokul Borade',
  city: 'Nashik',
  state: 'Maharashtra',
  country: 'India',
  countryCode: 'IN',
  locationDisplay: 'Nashik, Maharashtra, India',
  phoneDisplay: '+91 9579492852',
  phoneHref: 'tel:+919579492852',
  whatsappNumber: '919579492852',
  email: 'boradegokul154@gmail.com',
  emailHref: 'mailto:boradegokul154@gmail.com',
  values: ['Precision', 'Strength', 'Quality', 'Trust'],
};

const rawInstagramHandle = (import.meta.env?.VITE_INSTAGRAM_HANDLE || 'the_metalexperts')
  .trim()
  .replace(/^@/, '');

export const SOCIAL = {
  instagramHandle: rawInstagramHandle || 'the_metalexperts',
  isInstagramConfigured: true,
  instagramProfileUrl: `https://www.instagram.com/${rawInstagramHandle || 'the_metalexperts'}/`,
  /**
   * Manually curated official Instagram post URLs.
   * When real post URLs are supplied, the site renders official Instagram embeds
   * (`https://www.instagram.com/p/{CODE}/embed`) rather than fake feeds or scraping.
   * Example entry: { id: 'post-1', postUrl: 'https://www.instagram.com/p/SHORTCODE/', serviceId: 'custom-gates' }
   */
  curatedInstagramPosts: [],
};

export const SITE = {
  url: (import.meta.env?.VITE_SITE_URL || 'https://themetalexperts.in').replace(/\/$/, ''),
  alternativeDomains: ['tmefabrication.in', 'themetalexpertsnashik.in'],
  defaultOgImage: '/brand/og-default.jpg',
};

export const FORMS = {
  quoteEndpoint: (import.meta.env?.VITE_FORMSPREE_QUOTE_ENDPOINT || '').trim(),
  partnerEndpoint: (import.meta.env?.VITE_FORMSPREE_PARTNER_ENDPOINT || '').trim(),
  maxUploadBytes: 5 * 1024 * 1024, // 5 MB safe limit for optional reference image upload
};

export const ANALYTICS = {
  ga4Id: (import.meta.env?.VITE_GA4_ID || '').trim(),
  gtmId: (import.meta.env?.VITE_GTM_ID || '').trim(),
  googleAdsId: (import.meta.env?.VITE_GOOGLE_ADS_ID || '').trim(),
  googleAdsQuoteLabel: (import.meta.env?.VITE_GOOGLE_ADS_QUOTE_LABEL || '').trim(),
  googleAdsPartnerLabel: (import.meta.env?.VITE_GOOGLE_ADS_PARTNER_LABEL || '').trim(),
  metaPixelId: (import.meta.env?.VITE_META_PIXEL_ID || '').trim(),
  gscVerification: (import.meta.env?.VITE_GSC_VERIFICATION || '').trim(),
};
