import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Check } from 'lucide-react';
import { getServiceBySlug, SERVICES } from '../data/services';
import { getCampaignBySlug } from '../data/campaigns';
import { PROJECT_ITEMS } from '../data/projects';
import { FABRICATION_GUIDES } from '../data/guides';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MediaSlot } from '../components/MediaSlot';
import { PrimaryQuoteButton, WhatsAppActionLink } from '../components/ActionButtons';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { lang, ui } = useI18n();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const s = service[lang] || service.en;
  const campaign = getCampaignBySlug(service.campaignSlug);
  const relatedProject = PROJECT_ITEMS.find((p) => p.serviceSlug === service.slug);
  const relatedGuide = FABRICATION_GUIDES.find((g) => g.serviceSlug === service.slug);

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.breadcrumbs.services, url: buildPath(lang, 'services') },
    { name: s.shortTitle, url: buildPath(lang, `services/${service.slug}`) },
  ];

  const sectionLabels = {
    en: {
      requirements: 'Typical Customer Requirements',
      specs: 'Fabrication & Material Specifications',
      relatedWork: 'Design ideas & guides',
      otherServices: 'Other Fabrication Services',
      readGuide: 'Read Buyer Guide',
    },
    mr: {
      requirements: 'ग्राहकांच्या नेहमीच्या गरजा',
      specs: 'फॅब्रिकेशन व मटेरियल तपशील',
      relatedWork: 'संबंधित प्रकल्प व माहिती',
      otherServices: 'इतर फॅब्रिकेशन सेवा',
      readGuide: 'मार्गदर्शक वाचा',
    },
    hi: {
      requirements: 'ग्राहकों की प्रमुख आवश्यकताएं',
      specs: 'फैब्रिकेशन एवं मटेरियल विवरण',
      relatedWork: 'संबंधित प्रोजेक्ट व गाइड',
      otherServices: 'अन्य फैब्रिकेशन सेवाएं',
      readGuide: 'उपयोगी गाइड पढ़ें',
    },
  }[lang];

  return (
    <>
      <SeoHead
        title={s.seoTitle}
        description={s.seoDescription}
        breadcrumbs={breadcrumbs}
        serviceSchema={{ name: s.title, description: s.description }}
      />

      {/* Service Hero */}
      <section className="bg-steel-grid text-warm-100 py-12 lg:py-18 border-b border-graphite-700">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} theme="dark" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block">
                {s.category}
              </span>
              <h1 className="display-heading font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight">
                {lang === 'en' ? s.title + ' in Nashik' : s.title}
              </h1>
              <p className="text-base sm:text-lg text-steel-300 leading-relaxed">{s.description}</p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <PrimaryQuoteButton to={`${buildPath(lang, 'request-quote')}?service=${service.slug}`}>
                  {ui.ctas.requestQuote}
                </PrimaryQuoteButton>
                <WhatsAppActionLink
                  message={s.whatsappMessage}
                  label={ui.ctas.whatsappUs}
                  trackingContext={`service_detail_${service.slug}`}
                  variant="solid"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaSlot
                slotId={service.mediaId}
                alt={s.title}
                theme="dark"
                aspectClass="aspect-[4/3]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Requirements & Specifications */}
      <section className="bg-drafting-grid py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Customer Requirements */}
          <div className="lg:col-span-6 bg-warm-50 border border-graphite-900 p-6 sm:p-8 space-y-5">
            <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold text-graphite-900">
              {sectionLabels.requirements}
            </h2>
            <ul className="space-y-3.5">
              {s.requirements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 pb-3 border-b last:border-b-0 border-warm-rule text-graphite-900"
                >
                  <Check className="w-5 h-5 text-spark-text shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm sm:text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Spec Ledger */}
          <div className="lg:col-span-6 bg-graphite-900 text-warm-100 border border-graphite-700 p-6 sm:p-8 space-y-5">
            <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold">
              {sectionLabels.specs}
            </h2>
            <dl className="divide-y divide-graphite-800 border-t border-graphite-800">
              {s.specs.map((spec) => (
                <div key={spec.label} className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="font-mono text-xs uppercase tracking-wider text-spark-400 font-semibold">
                    {spec.label}
                  </dt>
                  <dd className="sm:col-span-2 text-sm sm:text-base text-steel-300">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Related Project Showcase, Guide & All Services Navigation */}
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-warm-50 border border-warm-rule p-6 space-y-4">
            <h2 className="font-display text-xl font-bold uppercase text-graphite-900">
              {sectionLabels.relatedWork}
            </h2>
            {relatedProject && (
              <Link
                to={buildPath(lang, `projects/${relatedProject.slug}`)}
                className="flex items-center justify-between gap-3 p-4 border border-warm-rule hover:border-graphite-900 bg-warm-100 transition-colors"
              >
                <div>
                  <span className="font-semibold text-sm text-graphite-900">
                    {(relatedProject[lang] || relatedProject.en).title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            )}
            {campaign && (
              <Link
                className="flex items-center justify-between gap-3 p-4 bg-warm-100 text-sm font-bold hover:text-spark-text"
                to={buildPath(lang, 'nashik/' + campaign.slug)}
              >
                {campaign[lang].keywordLabel}
                <ArrowRight size={16} />
              </Link>
            )}
            {relatedGuide && (
              <Link
                to={buildPath(lang, `guides/${relatedGuide.slug}`)}
                className="flex items-center justify-between gap-3 p-4 border border-warm-rule hover:border-graphite-900 bg-warm-100 transition-colors"
              >
                <div className="flex items-start gap-2.5">
                  <BookOpen className="w-4 h-4 text-spark-text mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="font-mono text-[11px] text-steel-500 block">
                      {sectionLabels.readGuide}
                    </span>
                    <span className="font-semibold text-sm text-graphite-900">
                      {(relatedGuide[lang] || relatedGuide.en).title}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            )}
          </div>

          <div className="lg:col-span-7 bg-warm-50 border border-warm-rule p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold uppercase text-graphite-900">
                {sectionLabels.otherServices}
              </h2>
              <Link
                to={buildPath(lang, 'services')}
                className="inline-flex items-center gap-1 font-mono text-xs uppercase text-spark-text hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{ui.nav.services}</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SERVICES.filter((other) => other.slug !== service.slug).map((other) => {
                const o = other[lang] || other.en;
                return (
                  <Link
                    key={other.slug}
                    to={buildPath(lang, `services/${other.slug}`)}
                    className="flex items-center justify-between p-3 border border-warm-rule hover:border-graphite-900 text-sm font-medium text-graphite-900 transition-colors"
                  >
                    <span>
                      <span className="font-mono text-xs text-spark-text mr-2">{other.index}</span>
                      {o.shortTitle}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-steel-500" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
