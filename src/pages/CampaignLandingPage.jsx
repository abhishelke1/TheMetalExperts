import { useParams } from 'react-router-dom';
import { Check, MapPin, UserCheck } from 'lucide-react';
import { getCampaignBySlug } from '../data/campaigns';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { MediaSlot } from '../components/MediaSlot';
import { PhoneActionLink, WhatsAppActionLink } from '../components/ActionButtons';
import { QuoteForm } from '../components/QuoteForm';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

/**
 * Search & Google Ads Campaign Landing Page:
 * Focused layout without distracting navigation menus, matching user search intent,
 * showcasing service illustrations, click-to-call, WhatsApp CTA, and quote form.
 */
export function CampaignLandingPage() {
  const { slug } = useParams();
  const { lang, ui } = useI18n();
  const campaign = getCampaignBySlug(slug);

  if (!campaign) {
    return <NotFoundPage />;
  }

  const c = campaign[lang] || campaign.en;
  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: c.keywordLabel, url: buildPath(lang, `nashik/${campaign.slug}`) },
  ];

  return (
    <>
      <SeoHead
        title={c.seoTitle}
        description={c.seoDescription}
        breadcrumbs={breadcrumbs}
        serviceSchema={{ name: c.h1, description: c.subheadline }}
      />

      <section className="bg-steel-grid text-warm-100 py-10 lg:py-16 border-b border-graphite-700">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 border border-graphite-700 bg-graphite-950 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-spark-400">
              <span>{c.keywordLabel}</span>
            </div>

            <h1 className="display-heading font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-tight">
              {c.h1}
            </h1>

            <p className="text-base sm:text-lg text-steel-300 leading-relaxed">
              {c.subheadline}
            </p>

            <ul className="space-y-2.5 pt-1">
              {c.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-warm-100">
                  <Check className="w-5 h-5 text-spark-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <WhatsAppActionLink
                message={c.whatsappMessage}
                label={ui.ctas.whatsappUs}
                trackingContext={`landing_${campaign.slug}`}
                variant="solid"
              />
              <PhoneActionLink trackingContext={`landing_${campaign.slug}`} theme="dark" />
            </div>

            <div className="pt-4 border-t border-graphite-800 flex flex-wrap gap-6 text-xs font-mono text-steel-300">
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-spark-400" aria-hidden="true" />
                <span>{ui.brand.ownerName}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-spark-400" aria-hidden="true" />
                <span>{ui.brand.locationValue}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaSlot
              slotId={campaign.mediaId}
              alt={c.h1}
              theme="dark"
              aspectClass="aspect-[4/3]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-drafting-grid py-12 lg:py-16">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteForm
            defaultService={campaign.serviceSlug}
            trackingSource={`campaign_${campaign.slug}`}
          />
        </div>
      </section>
    </>
  );
}
