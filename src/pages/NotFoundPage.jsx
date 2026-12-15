import { Link } from 'react-router-dom';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  const { lang, ui } = useI18n();
  const nf = ui.notFound;

  return (
    <>
      <SeoHead
        title={`${nf.title} | ${ui.brand.name}`}
        description={nf.description}
        noIndex
      />
      <section className="bg-steel-grid text-warm-100 py-20 lg:py-28">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6 text-center space-y-5">
          <span className="font-mono text-xs uppercase tracking-widest text-spark-400 block">
            {nf.code}
          </span>
          <h1 className="display-heading font-display text-4xl sm:text-6xl font-extrabold uppercase">
            {nf.title}
          </h1>
          <p className="text-base text-steel-300 leading-relaxed">{nf.description}</p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={buildPath(lang)}
              className="chamfer-btn bg-spark-500 hover:bg-spark-400 text-graphite-950 font-bold text-sm px-6 py-3"
            >
              {nf.backHome}
            </Link>
            <Link
              to={buildPath(lang, 'services')}
              className="border border-steel-400 hover:border-warm-100 text-warm-100 font-semibold text-sm px-6 py-3"
            >
              {nf.viewServices}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
