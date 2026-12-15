import { ANALYTICS, BUSINESS, SITE, SOCIAL, SUPPORTED_LANGUAGES } from '../config/site';

/**
 * Generates Schema.org LocalBusiness JSON-LD containing strictly verified business details.
 */
export function buildLocalBusinessSchema(lang = 'en') {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE.url}/#business`,
    name: BUSINESS.name,
    description:
      lang === 'mr'
        ? 'नाशिक, महाराष्ट्र येथील मेटल आणि अ‍ॅल्युमिनियम फॅब्रिकेशन कार्यशाळा — औद्योगिक शेड, सेफ्टी डोअर्स, कस्टम गेट्स, ग्रील विंडोज, रेलिंग, स्लायडिंग खिडक्या, मेटल स्टँड आणि सोलर पॅनेल स्ट्रक्चर.'
        : lang === 'hi'
        ? 'नाशिक, महाराष्ट्र में मेटल और एल्युमिनियम फैब्रिकेशन व्यवसाय — इंडस्ट्रियल शेड, सेफ्टी डोर, कस्टम गेट, ग्रिल विंडो, रेलिंग, स्लाइडिंग विंडो, मेटल स्टैंड और सोलर पैनल इंस्टॉलेशन।'
        : 'Metal & Aluminium Fabricator in Nashik, Maharashtra, India offering industrial sheds, safety doors, metal stands, custom gates, grill windows, railing works, sliding windows, and solar panel installation.',
    url: `${SITE.url}/${lang}`,
    telephone: BUSINESS.phoneHref.slice(4),
    email: BUSINESS.email,
    sameAs: SOCIAL.instagramProfileUrl ? [SOCIAL.instagramProfileUrl] : undefined,
    image: `${SITE.url}${SITE.defaultOgImage}`,
    logo: `${SITE.url}/brand/tme-logo-light.png`,
    founder: {
      '@type': 'Person',
      name: BUSINESS.owner,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.state,
      addressCountry: BUSINESS.countryCode,
    },
    areaServed: {
      '@type': 'City',
      name: BUSINESS.city,
    },
  };

  return schema;
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE.url}${item.url}`,
    })),
  };
}

export function buildServiceSchema({ name, description, url }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: name,
    name,
    description,
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${SITE.url}/#business`,
      name: BUSINESS.name,
      telephone: BUSINESS.phoneHref.slice(4),
    },
    areaServed: {
      '@type': 'City',
      name: BUSINESS.city,
    },
    url: url.startsWith('http') ? url : `${SITE.url}${url}`,
  };
}

export function getCanonicalAndAlternates(pathname) {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const parts = cleanPath.split('/').filter(Boolean);
  const currentLang = SUPPORTED_LANGUAGES.includes(parts[0]) ? parts[0] : 'en';
  const rest = SUPPORTED_LANGUAGES.includes(parts[0]) ? parts.slice(1).join('/') : parts.join('/');

  const makeUrl = (l) => (rest ? `${SITE.url}/${l}/${rest}` : `${SITE.url}/${l}`);

  return {
    canonical: makeUrl(currentLang),
    alternates: SUPPORTED_LANGUAGES.map((l) => ({
      hrefLang: l,
      href: makeUrl(l),
    })),
    xDefault: makeUrl('en'),
    gscVerification: ANALYTICS.gscVerification,
  };
}
