import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Share2 } from 'lucide-react';
import { getProjectBySlug, PROJECT_ITEMS } from '../data/projects';
import { getServiceBySlug } from '../data/services';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { trackEvent } from '../utils/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MediaSlot } from '../components/MediaSlot';
import {
  PhoneActionLink,
  PrimaryQuoteButton,
  WhatsAppActionLink,
} from '../components/ActionButtons';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { lang, ui } = useI18n();
  const [copied, setCopied] = useState(false);

  const project = getProjectBySlug(slug);
  if (!project) {
    return <NotFoundPage />;
  }

  const p = project[lang] || project.en;
  const service = getServiceBySlug(project.serviceSlug);
  const serviceCopy = service ? service[lang] || service.en : null;

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.breadcrumbs.projects, url: buildPath(lang, 'projects') },
    { name: p.title, url: buildPath(lang, `projects/${project.slug}`) },
  ];

  const labels = {
    en: {
      scopeTitle: 'Fabrication Scope & Work Details',
      moreProjects: 'More Project Categories',
      categoryLabel: 'Service Category',
    },
    mr: {
      scopeTitle: 'कामाची व्याप्ती आणि तपशील',
      moreProjects: 'इतर प्रकल्प श्रेणी',
      categoryLabel: 'सेवा प्रकार',
    },
    hi: {
      scopeTitle: 'कार्य क्षेत्र एवं विवरण',
      moreProjects: 'अन्य प्रोजेक्ट श्रेणियाँ',
      categoryLabel: 'सेवा श्रेणी',
    },
  }[lang];

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unsupported
    }
  };

  return (
    <>
      <SeoHead
        title={`${p.title} | ${ui.brand.name} Nashik`}
        description={p.description}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-steel-grid text-warm-100 py-12 lg:py-16 border-b border-graphite-700">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} theme="dark" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="space-y-3 max-w-3xl">
              <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block">
                {p.categoryLabel}
              </span>
              <h1 className="display-heading font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight">
                {p.title}
              </h1>
              <p className="text-steel-300 text-sm">{ui.media.example}</p>
            </div>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-2 self-start border border-graphite-600 hover:border-warm-100 text-xs font-mono uppercase tracking-wider px-4 py-2.5 text-warm-100 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#4CC38A]" aria-hidden="true" />
                  <span>{ui.ctas.linkCopied}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-spark-400" aria-hidden="true" />
                  <span>{ui.ctas.shareProject}</span>
                </>
              )}
            </button>
          </div>

          <MediaSlot
            slotId={project.mediaId}
            alt={p.title}
            theme="dark"
            aspectClass="aspect-[16/9]"
            priority
          />
        </div>
      </section>

      <section className="bg-drafting-grid py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-warm-50 border border-graphite-900 p-6 sm:p-8 space-y-6">
            <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold text-graphite-900">
              {labels.scopeTitle}
            </h2>
            <p className="text-base text-steel-600 leading-relaxed">{p.description}</p>

            <ul className="space-y-3 pt-2">
              {p.scopePoints.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-3 pb-3 border-b last:border-b-0 border-warm-rule text-graphite-900"
                >
                  <Check className="w-5 h-5 text-spark-text shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm sm:text-base">{pt}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <PrimaryQuoteButton to={`${buildPath(lang, 'request-quote')}?service=${project.serviceSlug}`}>
                {ui.ctas.requestQuote}
              </PrimaryQuoteButton>
              <WhatsAppActionLink
                message={p.whatsappMessage}
                label={ui.ctas.whatsappUs}
                trackingContext={`project_detail_${project.slug}`}
                variant="solid"
              />
              <PhoneActionLink trackingContext={`project_detail_${project.slug}`} theme="light" />
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-graphite-900 text-warm-100 p-6 border border-graphite-700 space-y-4">
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-spark-400">
                    {labels.categoryLabel}
                  </dt>
                  <dd className="text-base font-semibold mt-0.5">{p.categoryLabel}</dd>
                </div>
              </dl>

              {service && serviceCopy && (
                <Link
                  to={buildPath(lang, `services/${service.slug}`)}
                  onClick={() => trackEvent('project_inquiry_click', { context: 'service_link' })}
                  className="mt-4 flex items-center justify-between gap-2 p-3.5 border border-graphite-700 hover:border-spark-500 text-sm font-semibold text-warm-100 transition-colors"
                >
                  <span>{serviceCopy.shortTitle}</span>
                  <ArrowRight className="w-4 h-4 text-spark-400 shrink-0" />
                </Link>
              )}
            </div>

            <div className="bg-warm-50 border border-warm-rule p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold uppercase text-graphite-900">
                  {labels.moreProjects}
                </h2>
                <Link
                  to={buildPath(lang, 'projects')}
                  className="inline-flex items-center gap-1 text-xs font-mono text-spark-text hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{ui.nav.projects}</span>
                </Link>
              </div>
              <div className="space-y-2">
                {PROJECT_ITEMS.filter((item) => item.slug !== project.slug)
                  .slice(0, 4)
                  .map((other) => {
                    const o = other[lang] || other.en;
                    return (
                      <Link
                        key={other.slug}
                        to={buildPath(lang, `projects/${other.slug}`)}
                        className="flex items-center justify-between p-3 border border-warm-rule hover:border-graphite-900 text-sm text-graphite-900 transition-colors"
                      >
                        <span>{o.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-steel-500 shrink-0" />
                      </Link>
                    );
                  })}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
