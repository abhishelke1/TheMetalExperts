import { useSearchParams } from 'react-router-dom';
import { MapPin, UserCheck } from 'lucide-react';
import { PAGES_COPY } from '../data/pages';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QuoteForm } from '../components/QuoteForm';
import {
  EmailActionLink,
  PhoneActionLink,
  WhatsAppActionLink,
} from '../components/ActionButtons';
import { SeoHead } from '../components/SeoHead';

export function RequestQuotePage() {
  const { lang, ui } = useI18n();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';
  const copy = (PAGES_COPY[lang] || PAGES_COPY.en).quotePage;

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.nav.quote, url: buildPath(lang, 'request-quote') },
  ];

  return (
    <>
      <SeoHead
        title={copy.seoTitle}
        description={copy.seoDescription}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-steel-grid text-warm-100 py-12 lg:py-16 border-b border-graphite-700">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} theme="dark" />
          <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block mb-2">
            {copy.eyebrow}
          </span>
          <h1 className="display-heading font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight max-w-3xl mb-3">
            {copy.heading}
          </h1>
          <p className="text-base text-steel-300 max-w-2xl leading-relaxed">{copy.intro}</p>
        </div>
      </section>

      <section className="bg-drafting-grid py-12 lg:py-18">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <QuoteForm defaultService={preselectedService} trackingSource="quote_page" />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-graphite-900 text-warm-100 border border-graphite-700 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold uppercase text-spark-400">
                {ui.footer.contactTitle}
              </h2>
              <div className="space-y-3 text-sm text-steel-300">
                <p className="flex items-start gap-2.5">
                  <UserCheck className="w-4 h-4 text-spark-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-warm-100 block">{ui.brand.ownerName}</strong>
                    <span className="text-xs text-steel-400">{ui.brand.ownerLabel}</span>
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-spark-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{ui.brand.locationValue}</span>
                </p>
              </div>
              <div className="pt-3 border-t border-graphite-800 flex flex-col gap-2.5">
                <WhatsAppActionLink
                  message={ui.whatsapp.headerMessage}
                  label={ui.ctas.whatsappUs}
                  trackingContext="quote_sidebar"
                  variant="solid"
                />
                <EmailActionLink trackingContext="quote_sidebar" theme="dark" />
                <PhoneActionLink trackingContext="quote_sidebar" theme="dark" />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
