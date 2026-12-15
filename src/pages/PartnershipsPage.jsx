import { PAGES_COPY } from '../data/pages';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PartnershipForm } from '../components/PartnershipForm';
import { PhoneActionLink, WhatsAppActionLink } from '../components/ActionButtons';
import { SeoHead } from '../components/SeoHead';

export function PartnershipsPage() {
  const { lang, ui } = useI18n();
  const copy = (PAGES_COPY[lang] || PAGES_COPY.en).partnerships;

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.nav.partnerships, url: buildPath(lang, 'partnerships') },
  ];

  return (
    <>
      <SeoHead
        title={copy.seoTitle}
        description={copy.seoDescription}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-steel-grid text-warm-100 py-14 lg:py-18 border-b border-graphite-700">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} theme="dark" />
          <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block mb-2">
            {copy.eyebrow}
          </span>
          <h1 className="display-heading font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight max-w-4xl mb-4">
            {copy.heading}
          </h1>
          <p className="text-base sm:text-lg text-steel-300 max-w-3xl leading-relaxed mb-6">
            {copy.intro}
          </p>
          <div className="flex flex-wrap gap-3">
            <WhatsAppActionLink
              message={ui.whatsapp.dealerMessage}
              label={ui.ctas.whatsappUs}
              trackingContext="partnerships_hero"
              variant="solid"
            />
            <PhoneActionLink trackingContext="partnerships_hero" theme="dark" />
          </div>
        </div>
      </section>

      <section className="bg-drafting-grid py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Partner Categories */}
          <div className="lg:col-span-5 space-y-4">
            {copy.partnerTypes.map((pt, idx) => (
              <div key={pt.title} className="bg-warm-50 border border-graphite-900 p-6 space-y-2">
                <span className="font-mono text-xs font-bold text-spark-text block">
                  0{idx + 1}
                </span>
                <h2 className="display-heading font-display text-2xl font-bold text-graphite-900">
                  {pt.title}
                </h2>
                <p className="text-sm text-steel-600 leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>

          {/* Dedicated Partnership Inquiry Form */}
          <div className="lg:col-span-7">
            <PartnershipForm />
          </div>
        </div>
      </section>
    </>
  );
}
