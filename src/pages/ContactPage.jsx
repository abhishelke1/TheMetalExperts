import { Instagram, Mail, MapPin, Phone, UserCheck } from 'lucide-react';
import { BUSINESS, SOCIAL } from '../config/site';
import { PAGES_COPY } from '../data/pages';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QuoteForm } from '../components/QuoteForm';
import {
  WhatsAppActionLink,
} from '../components/ActionButtons';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const { lang, ui } = useI18n();
  const copy = (PAGES_COPY[lang] || PAGES_COPY.en).contact;

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.nav.contact, url: buildPath(lang, 'contact') },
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
          <p className="text-base sm:text-lg text-steel-300 max-w-2xl leading-relaxed">
            {copy.intro}
          </p>
        </div>
      </section>

      <section className="bg-drafting-grid py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Verified Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-graphite-900 text-warm-100 border border-graphite-700 p-6 sm:p-8 space-y-5">
              <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold text-spark-400">
                {ui.brand.name}
              </h2>

              <div className="space-y-4 text-sm text-steel-300">
                <div className="flex items-start gap-3">
                  <UserCheck className="w-5 h-5 text-spark-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-xs font-mono uppercase text-steel-400 block">
                      {ui.brand.ownerLabel}
                    </span>
                    <strong className="text-base text-warm-100">{ui.brand.ownerName}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-spark-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-xs font-mono uppercase text-steel-400 block">
                      {lang === 'mr' ? 'फोन / व्हाट्सअ‍ॅप' : lang === 'hi' ? 'फोन / व्हाट्सएप' : 'Phone / WhatsApp'}
                    </span>
                    <a
                      href={BUSINESS.phoneHref}
                      className="text-base font-mono font-bold text-warm-100 hover:text-spark-400"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-spark-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-xs font-mono uppercase text-steel-400 block">
                      {lang === 'mr' ? 'ईमेल' : lang === 'hi' ? 'ईमेल' : 'Email'}
                    </span>
                    <a
                      href={BUSINESS.emailHref}
                      className="text-sm sm:text-base font-mono font-semibold text-warm-100 hover:text-spark-400 break-all"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-spark-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-xs font-mono uppercase text-steel-400 block">
                      {ui.brand.locationLabel}
                    </span>
                    <strong className="text-base text-warm-100 block">
                      {ui.brand.locationValue}
                    </strong>

                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="w-5 h-5 text-spark-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-xs font-mono uppercase text-steel-400 block">
                      {ui.footer.instagramHeading}
                    </span>
                    {SOCIAL.isInstagramConfigured ? (
                      <a
                        href={SOCIAL.instagramProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base text-warm-100 hover:text-spark-400"
                      >
                        @{SOCIAL.instagramHandle}
                      </a>
                    ) : (
                      <span className="text-sm text-steel-300">{SOCIAL.instagramHandle}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-graphite-800 flex flex-col gap-3">
                <WhatsAppActionLink
                  message={ui.whatsapp.headerMessage}
                  label={ui.ctas.whatsappUs}
                  trackingContext="contact_page"
                  variant="solid"
                />
              </div>
            </div>

            <div className="bg-warm-50 border border-warm-rule p-6 space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-graphite-900">
                {copy.serviceAreaHeading}
              </h2>
              <p className="text-sm text-steel-600 leading-relaxed">{copy.serviceAreaBody}</p>
            </div>
          </div>

          {/* Direct Inquiry Form */}
          <div className="lg:col-span-7">
            <QuoteForm trackingSource="contact_page" />
          </div>
        </div>
      </section>
    </>
  );
}
