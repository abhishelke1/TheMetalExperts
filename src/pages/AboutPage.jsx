import { MapPin, UserCheck } from 'lucide-react';
import { PAGES_COPY } from '../data/pages';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { BrandLogo } from '../components/BrandLogo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MediaSlot } from '../components/MediaSlot';
import {
  PhoneActionLink,
  PrimaryQuoteButton,
  WhatsAppActionLink,
} from '../components/ActionButtons';
import { SeoHead } from '../components/SeoHead';

export function AboutPage() {
  const { lang, ui } = useI18n();
  const copy = (PAGES_COPY[lang] || PAGES_COPY.en).about;
  const whyCopy = (PAGES_COPY[lang] || PAGES_COPY.en).home.whySection;

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.nav.about, url: buildPath(lang, 'about') },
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

            <div className="pt-2 flex flex-wrap gap-6 border-t border-graphite-700">
              <div className="flex items-center gap-2.5 text-sm">
                <UserCheck className="w-4 h-4 text-spark-400 shrink-0" aria-hidden="true" />
                <span>
                  <span className="text-steel-400 mr-1.5">{ui.brand.ownerLabel}:</span>
                  <strong className="text-warm-100">{ui.brand.ownerName}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <MapPin className="w-4 h-4 text-spark-400 shrink-0" aria-hidden="true" />
                <span>{ui.brand.locationValue}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-graphite-950 border border-graphite-700 p-8 flex flex-col items-center justify-center gap-6">
            <BrandLogo variant="dark" className="w-64 sm:w-72" />
            <p className="font-mono text-xs uppercase tracking-widest text-steel-300 text-center">
              {ui.brand.positioning}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-drafting-grid py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="display-heading font-display text-3xl sm:text-4xl font-extrabold uppercase text-graphite-900">
              {copy.storyHeading}
            </h2>
            {copy.storyParagraphs.map((para) => (
              <p key={para} className="text-base text-steel-600 leading-relaxed">
                {para}
              </p>
            ))}

            <div className="pt-4 flex flex-wrap gap-3">
              <PrimaryQuoteButton to={buildPath(lang, 'request-quote')}>
                {ui.ctas.requestQuote}
              </PrimaryQuoteButton>
              <WhatsAppActionLink
                message={ui.whatsapp.headerMessage}
                label={ui.ctas.whatsappUs}
                trackingContext="about_page"
                variant="solid"
              />
              <PhoneActionLink trackingContext="about_page" theme="light" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaSlot
              slotId="hero-workshop"
              alt={ui.brand.tagline}
              theme="light"
              aspectClass="aspect-[16/11]"
            />
          </div>
        </div>

        {/* Core Values Grid */}
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold uppercase text-graphite-900 mb-6">
            {copy.pillarsHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-graphite-900 bg-warm-50 divide-y sm:divide-y-0 sm:divide-x divide-graphite-900">
            {whyCopy.principles.map((p, i) => (
              <div key={p.title} className="p-6 space-y-2">
                <span className="font-mono text-xs font-bold text-spark-text block">
                  0{i + 1}
                </span>
                <h3 className="display-heading font-display text-2xl font-bold text-graphite-900">
                  {p.title}
                </h3>
                <p className="text-sm text-steel-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
