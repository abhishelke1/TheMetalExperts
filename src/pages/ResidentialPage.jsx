import { ServiceGrid } from '../components/ServiceGrid';
import { Check } from 'lucide-react';
import { PAGES_COPY } from '../data/pages';
import { SERVICES } from '../data/services';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MediaSlot } from '../components/MediaSlot';
import {
  PhoneActionLink,
  PrimaryQuoteButton,
  WhatsAppActionLink,
} from '../components/ActionButtons';
import { SeoHead } from '../components/SeoHead';

export function ResidentialPage() {
  const { lang, ui } = useI18n();
  const copy = (PAGES_COPY[lang] || PAGES_COPY.en).residential;

  const residentialServices = SERVICES.filter(
    (s) => s.segment === 'residential' || s.segment === 'both'
  );

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.nav.residential, url: buildPath(lang, 'residential-fabrication') },
  ];

  return (
    <>
      <SeoHead
        title={copy.seoTitle}
        description={copy.seoDescription}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-steel-grid text-warm-100 py-14 lg:py-18 border-b border-graphite-700">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Breadcrumbs items={breadcrumbs} theme="dark" />
            <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block">
              {copy.eyebrow}
            </span>
            <h1 className="display-heading font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight">
              {copy.heading}
            </h1>
            <p className="text-base sm:text-lg text-steel-300 leading-relaxed max-w-2xl">
              {copy.intro}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <PrimaryQuoteButton to={buildPath(lang, 'request-quote')}>
                {ui.ctas.requestQuote}
              </PrimaryQuoteButton>
              <WhatsAppActionLink
                message={ui.whatsapp.headerMessage}
                label={ui.ctas.whatsappUs}
                trackingContext="residential_page"
                variant="solid"
              />
              <PhoneActionLink trackingContext="residential_page" theme="dark" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaSlot
              slotId="safety-doors"
              alt={copy.heading}
              theme="dark"
              aspectClass="aspect-[4/3]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-drafting-grid py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Homeowner Checklist */}
          <div className="bg-warm-50 border border-graphite-900 p-6 sm:p-8">
            <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold text-graphite-900 mb-6">
              {copy.checklistHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {copy.checklist.map((item) => (
                <div key={item} className="flex items-start gap-3 p-3.5 border border-warm-rule bg-warm-100">
                  <Check className="w-5 h-5 text-spark-text shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-graphite-900">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Matching Residential Services */}
          <ServiceGrid items={residentialServices} />
        </div>
      </section>
    </>
  );
}
