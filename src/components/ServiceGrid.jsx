import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { buildPath } from '../data/routes';
import { SERVICES, getServiceBySlug } from '../data/services';
import { useI18n } from '../i18n/I18nContext';
import { MediaSlot } from './MediaSlot';

const featured = ['custom-gates', 'industrial-sheds', 'railing-works', 'sliding-windows'];
const catalogue = [
  ...featured,
  ...SERVICES.map((s) => s.slug).filter((slug) => !featured.includes(slug)),
];

export function ServiceGrid({ preview = false, items }) {
  const { lang } = useI18n();
  const services = items || (preview ? featured : catalogue).map(getServiceBySlug);
  const Heading = preview ? 'h3' : 'h2';
  return (
    <div className="service-grid">
      {services.map((service, i) => {
        const s = service[lang];
        return (
          <Link
            key={service.slug}
            className="service-tile"
            to={buildPath(lang, 'services/' + service.slug)}
          >
            <MediaSlot
              slotId={service.mediaId}
              alt=""
              priority={!preview && i < 2}
              aspectClass="aspect-[1.35]"
            />
            <div>
              <Heading>{s.shortTitle}</Heading>
              <ArrowUpRight size={22} />
            </div>
            {!preview && <p>{s.summary}</p>}
          </Link>
        );
      })}
    </div>
  );
}
