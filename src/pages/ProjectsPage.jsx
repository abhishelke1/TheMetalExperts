import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { PAGES_COPY } from '../data/pages';
import { PROJECT_ITEMS } from '../data/projects';
import { SERVICES } from '../data/services';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MediaSlot } from '../components/MediaSlot';
import { PrimaryQuoteButton } from '../components/ActionButtons';
import { SeoHead } from '../components/SeoHead';

export function ProjectsPage() {
  const { lang, ui } = useI18n();
  const pageCopy = (PAGES_COPY[lang] || PAGES_COPY.en).projectsIndex;
  const [selectedCategory, setSelectedCategory] = useState('all');

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.breadcrumbs.projects, url: buildPath(lang, 'projects') },
  ];

  const filterButtons = useMemo(() => {
    return [
      { key: 'all', label: pageCopy.filterAll },
      ...SERVICES.map((srv) => ({
        key: srv.slug,
        label: srv[lang]?.shortTitle || srv.en.shortTitle,
      })),
    ];
  }, [lang, pageCopy.filterAll]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return PROJECT_ITEMS;
    return PROJECT_ITEMS.filter((p) => p.categoryKey === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <SeoHead
        title={pageCopy.seoTitle}
        description={pageCopy.seoDescription}
        breadcrumbs={breadcrumbs}
      />

      {/* Gallery Header */}
      <section className="bg-steel-grid text-warm-100 py-14 lg:py-18 border-b border-graphite-700">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} theme="dark" />
          <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block mb-2">
            {pageCopy.eyebrow}
          </span>
          <h1 className="display-heading font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight max-w-4xl mb-4">
            {pageCopy.heading}
          </h1>
          <p className="text-base sm:text-lg text-steel-300 max-w-3xl leading-relaxed">
            {pageCopy.intro}
          </p>
        </div>
      </section>

      {/* Category Filter Strip + Gallery Grid */}
      <section className="bg-drafting-grid py-12 lg:py-18">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div
            className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-warm-rule"
            role="group"
            aria-label={pageCopy.heading}
          >
            {filterButtons.map((btn) => {
              const isActive = selectedCategory === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setSelectedCategory(btn.key)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-graphite-900 text-warm-100 border-graphite-900'
                      : 'bg-warm-50 text-graphite-900 border-warm-rule hover:border-graphite-900'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          {/* Responsive Large-Format Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredProjects.map((project) => {
              const p = project[lang];
              return (
                <article
                  key={project.slug}
                  className="group bg-warm-50 border border-warm-rule flex flex-col"
                >
                  <Link to={buildPath(lang, `projects/${project.slug}`)} className="block">
                    <MediaSlot
                      slotId={project.mediaId}
                      alt={p.title}
                      theme="light"
                      aspectClass="aspect-[16/10]"
                    />
                  </Link>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold text-graphite-900">
                        <Link
                          to={buildPath(lang, `projects/${project.slug}`)}
                          className="hover:text-spark-text transition-colors"
                        >
                          {p.title}
                        </Link>
                      </h2>

                      <p className="text-sm text-steel-600 leading-relaxed">{p.description}</p>
                    </div>

                    <div className="pt-4 border-t border-warm-rule flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={buildPath(lang, `projects/${project.slug}`)}
                        className="inline-flex items-center gap-1.5 font-bold text-sm text-graphite-900 hover:text-spark-text"
                      >
                        <span>{ui.ctas.viewDetails}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(p.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('project_inquiry_click', { project: project.slug })}
                        className="inline-flex items-center gap-1.5 bg-[#1D6B44] hover:bg-[#175837] text-white text-xs font-semibold px-3.5 py-2 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{ui.ctas.whatsappUs}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 bg-graphite-900 text-warm-100 p-7 sm:p-9 border border-graphite-700 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold mb-1">
                {ui.ctas.requestQuote}
              </h2>
              <p className="text-sm text-steel-300">
                {ui.brand.ownerName} · {ui.brand.locationValue}
              </p>
            </div>
            <PrimaryQuoteButton to={buildPath(lang, 'request-quote')}>
              {ui.ctas.requestQuote}
            </PrimaryQuoteButton>
          </div>
        </div>
      </section>
    </>
  );
}
