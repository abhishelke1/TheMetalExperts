import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE } from '../config/site';
import { useI18n } from '../i18n/I18nContext';
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildServiceSchema,
  getCanonicalAndAlternates,
} from '../utils/seo';
import { trackPageView } from '../utils/analytics';

export function SeoHead({
  title,
  description,
  ogImage = SITE.defaultOgImage,
  breadcrumbs = [],
  serviceSchema,
  noIndex,
}) {
  const { pathname } = useLocation();
  const { lang, meta } = useI18n();
  const { canonical, alternates, xDefault, gscVerification } = getCanonicalAndAlternates(pathname);
  const image = new URL(ogImage, SITE.url).href;
  const schemas = [buildLocalBusinessSchema(lang)];
  if (breadcrumbs.length) schemas.push(buildBreadcrumbSchema(breadcrumbs));
  if (serviceSchema) schemas.push(buildServiceSchema({ ...serviceSchema, lang, url: canonical }));

  useEffect(() => {
    trackPageView(pathname, title);
  }, [pathname, title]);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}
      />
      {gscVerification && <meta name="google-site-verification" content={gscVerification} />}
      <link rel="canonical" href={canonical} />
      {alternates.map(({ hrefLang, href }) => (
        <link key={hrefLang} rel="alternate" hrefLang={hrefLang} href={href} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={xDefault} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content={meta.ogLocale} />
      <meta property="og:image" content={image} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
