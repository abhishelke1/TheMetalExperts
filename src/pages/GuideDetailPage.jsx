import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getGuideBySlug } from '../data/guides';
import { getServiceBySlug } from '../data/services';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PrimaryQuoteButton, WhatsAppActionLink } from '../components/ActionButtons';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function GuideDetailPage() {
  const { slug } = useParams();
  const { lang, ui } = useI18n();
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return <NotFoundPage />;
  }

  const g = guide[lang] || guide.en;
  const relatedService = getServiceBySlug(guide.serviceSlug);
  const serviceCopy = relatedService ? relatedService[lang] || relatedService.en : null;

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.breadcrumbs.guides, url: buildPath(lang, 'guides') },
    { name: g.category, url: buildPath(lang, `guides/${guide.slug}`) },
  ];

  return (
    <>
      <SeoHead
        title={`${g.title} | ${ui.brand.name}`}
        description={g.summary}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-steel-grid text-warm-100 py-12 lg:py-16 border-b border-graphite-700">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} theme="dark" />
          <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block mb-2">
            {g.category}
          </span>
          <h1 className="display-heading font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight mb-4">
            {g.title}
          </h1>
          <p className="text-base sm:text-lg text-steel-300 leading-relaxed">{g.summary}</p>
        </div>
      </section>

      <section className="bg-warm-100 py-12 lg:py-18">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <article className="bg-warm-50 border border-graphite-900 p-6 sm:p-10 space-y-8">
            {g.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2.5">
                <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold text-graphite-900">
                  {sec.heading}
                </h2>
                <p className="text-base text-steel-600 leading-relaxed">{sec.body}</p>
              </div>
            ))}

            <div className="pt-6 border-t border-warm-rule flex flex-wrap items-center gap-3">
              <PrimaryQuoteButton to={`${buildPath(lang, 'request-quote')}?service=${guide.serviceSlug}`}>
                {ui.ctas.requestQuote}
              </PrimaryQuoteButton>
              <WhatsAppActionLink
                message={serviceCopy?.whatsappMessage || ui.whatsapp.headerMessage}
                label={ui.ctas.whatsappUs}
                trackingContext={`guide_${guide.slug}`}
                variant="solid"
              />
            </div>
          </article>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to={buildPath(lang, 'guides')}
              className="inline-flex items-center gap-2 text-sm font-bold text-graphite-900 hover:text-spark-text"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{ui.nav.guides}</span>
            </Link>
            {relatedService && serviceCopy && (
              <Link
                to={buildPath(lang, `services/${relatedService.slug}`)}
                className="inline-flex items-center gap-2 text-sm font-bold text-spark-text hover:underline"
              >
                <span>{serviceCopy.title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
