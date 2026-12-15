import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { PAGES_COPY } from '../data/pages';
import { FABRICATION_GUIDES } from '../data/guides';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export function GuidesPage() {
  const { lang, ui } = useI18n();
  const copy = (PAGES_COPY[lang] || PAGES_COPY.en).guidesIndex;

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.breadcrumbs.guides, url: buildPath(lang, 'guides') },
  ];

  const minLabel = lang === 'mr' ? 'मिनिटे वाचन' : lang === 'hi' ? 'मिनट पढ़ें' : 'min read';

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
          <p className="text-base sm:text-lg text-steel-300 max-w-3xl leading-relaxed">
            {copy.intro}
          </p>
        </div>
      </section>

      <section className="bg-drafting-grid py-14 lg:py-20">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-graphite-900 border border-graphite-900 bg-warm-50">
          {FABRICATION_GUIDES.map((guide, idx) => {
            const g = guide[lang] || guide.en;
            return (
              <article
                key={guide.slug}
                className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-warm-100/70 transition-colors"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                    <span className="text-spark-text font-bold">0{idx + 1}</span>
                    <span className="uppercase tracking-wider text-steel-500">{g.category}</span>
                    <span className="inline-flex items-center gap-1 text-steel-500">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {guide.readMinutes} {minLabel}
                      </span>
                    </span>
                  </div>
                  <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold text-graphite-900">
                    <Link
                      to={buildPath(lang, `guides/${guide.slug}`)}
                      className="hover:text-spark-text transition-colors"
                    >
                      {g.title}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base text-steel-600 leading-relaxed">{g.summary}</p>
                </div>

                <Link
                  to={buildPath(lang, `guides/${guide.slug}`)}
                  className="inline-flex items-center gap-2 shrink-0 border border-graphite-900 hover:bg-graphite-900 hover:text-warm-100 px-4 py-2.5 text-sm font-bold transition-colors self-start md:self-center"
                >
                  <span>{ui.ctas.viewDetails}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
