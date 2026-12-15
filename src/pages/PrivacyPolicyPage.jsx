import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export function PrivacyPolicyPage() {
  const { lang, ui } = useI18n();
  const p = ui.privacy;

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: p.title, url: buildPath(lang, 'privacy-policy') },
  ];

  return (
    <>
      <SeoHead
        title={`${p.title} | ${ui.brand.name}`}
        description={p.intro}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-steel-grid text-warm-100 py-12 lg:py-16 border-b border-graphite-700">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} theme="dark" />
          <span className="font-mono text-xs uppercase tracking-widest text-spark-400 block mb-2">
            {p.updatedLabel}: {p.updatedDate}
          </span>
          <h1 className="display-heading font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
            {p.title}
          </h1>
        </div>
      </section>

      <section className="bg-warm-100 py-12 lg:py-16">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 bg-warm-50 border border-warm-rule p-6 sm:p-10 space-y-6">
          <p className="text-base text-graphite-900 leading-relaxed font-medium">{p.intro}</p>
          <div className="divide-y divide-warm-rule">
            {p.sections.map((sec) => (
              <div key={sec.heading} className="py-5 space-y-2">
                <h2 className="display-heading font-display text-xl sm:text-2xl font-bold text-graphite-900">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-base text-steel-600 leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
