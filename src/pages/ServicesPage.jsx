import { PAGES_COPY } from '../data/pages';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { ServiceGrid } from '../components/ServiceGrid';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export function ServicesPage() {
  const { lang, ui } = useI18n();
  const copy = PAGES_COPY[lang].servicesIndex;
  const breadcrumbs = [
    { name: ui.nav.home, url: buildPath(lang) },
    { name: ui.nav.services, url: buildPath(lang, 'services') },
  ];
  return (
    <>
      <SeoHead title={copy.seoTitle} description={copy.seoDescription} breadcrumbs={breadcrumbs} />
      <section className="bg-steel-grid text-white">
        <div className="wrap py-12">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="section-title">{copy.heading}</h1>
          <p className="text-steel-300 mt-4 max-w-2xl">{copy.intro}</p>
        </div>
      </section>
      <div className="wrap section-space">
        <ServiceGrid />
      </div>
    </>
  );
}
