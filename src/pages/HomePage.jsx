import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, Plus } from 'lucide-react';
import { SOCIAL } from '../config/site';
import { InstagramSection } from '../components/InstagramSection';
import { homeContent } from '../data/home';
import { PAGES_COPY } from '../data/pages';
import { getMediaSlot } from '../data/media';
import { getServiceBySlug } from '../data/services';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { ServiceGrid } from '../components/ServiceGrid';
import { SeoHead } from '../components/SeoHead';

const photos = ['hero-workshop', 'custom-gates', 'industrial-sheds'];

function Actions({ service }) {
  const { lang, ui } = useI18n();
  const copy = homeContent[lang];
  const message = service?.[lang].whatsappMessage || ui.whatsapp.headerMessage;
  return (
    <div className="action-pair">
      <Link
        className="btn hot"
        to={buildPath(lang, 'request-quote') + (service ? '?service=' + service.slug : '')}
      >
        {copy.quote}
        <ArrowRight size={19} strokeWidth={2.4} />
      </Link>
      <a
        className="btn outline-btn"
        href={buildWhatsAppUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { context: service?.slug || 'home' })}
      >
        <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            d="M3.6 17.2A10 10 0 1 1 7.1 20.7L2 22z"
          />
          <path d="M8.1 6.6c.6 0 .9 0 1.1.5l1.1 2.5c.1.4-.3.9-1 1.6-.2.2-.1.5.1.8a9 9 0 0 0 3.7 3.1c.4.2.6.1.8-.2l1.1-1.3c.3-.4.5-.3.9-.2l2.4 1.2c.4.2.3.7.2 1.2-.3 1.6-2.3 2.3-3.5 2.1-3.5-.6-6.9-3.2-8.6-6.9-.9-2 .3-4.4 1.7-4.4Z" />
        </svg>
        {copy.chat}
      </a>
    </div>
  );
}

function Hero() {
  const { lang } = useI18n();
  const copy = homeContent[lang];
  const [slide, setSlide] = useState(0);
  const [headline, accent, summary] = copy.slides[slide];
  const advance = (delta) => setSlide((i) => (i + delta + photos.length) % photos.length);
  return (
    <section className="hero" data-slide={slide}>
      <img
        key={slide}
        className="hero-photo"
        src={getMediaSlot(photos[slide]).src}
        fetchPriority="high"
        alt=""
      />
      <div className="wrap hero-inner">
        <div className="hero-main">
          <div className="location">
            <MapPin size={17} strokeWidth={2.6} />
            {copy.location}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <h1>
              {headline} <em>{accent}</em>
            </h1>
            <p>{summary}</p>
          </div>
          <Actions service={slide ? getServiceBySlug(photos[slide]) : null} />
        </div>
        <div className="slider-row">
          <div className="slide-count" aria-hidden="true">
            <strong>0{slide + 1}</strong>
            <span>
              <i style={{ width: ((slide + 1) / photos.length) * 100 + '%' }} />
            </span>
            0{photos.length}
          </div>
          <div className="slider-controls">
            <button aria-label={copy.previous} onClick={() => advance(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label={copy.next} onClick={() => advance(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const { lang, ui } = useI18n();
  const copy = homeContent[lang];
  const { seoTitle, seoDescription } = PAGES_COPY[lang].home;
  return (
    <>
      <SeoHead title={seoTitle} description={seoDescription} />
      <Hero />
      <section className="wrap section-space">
        <div className="section-row">
          <div>
            <span className="kicker">{copy.offer}</span>
            <h2 className="section-title">{copy.services}</h2>
          </div>
          <Link className="text-link" to={buildPath(lang, 'services')}>
            {copy.all}
            <ArrowRight size={19} />
          </Link>
        </div>
        <ServiceGrid preview />
      </section>
      <section className="local-section">
        <div className="wrap section-space info-grid">
          <div>
            <span className="kicker">{copy.local}</span>
            <h2 className="section-title">{copy.title}</h2>
            <p>{copy.body}</p>
            <div className="local-links">
              {[
                [ui.nav.residential, 'residential-fabrication'],
                [ui.nav.industrial, 'commercial-industrial-fabrication'],
                [ui.nav.partnerships, 'partnerships'],
              ].map(([label, path]) => (
                <Link key={path} to={buildPath(lang, path)}>
                  {label}
                  <ArrowUpRight size={17} />
                </Link>
              ))}
            </div>
          </div>
          <div className="questions">
            <h2>{copy.faq}</h2>
            {copy.questions.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={19} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {SOCIAL.curatedInstagramPosts.length > 0 && (
        <InstagramSection sectionCopy={PAGES_COPY[lang].home.instagramSection} />
      )}
      <section className="contact-strip">
        <div className="wrap">
          <div>
            <h2 className="section-title">{copy.start}</h2>
            <p>{copy.note}</p>
          </div>
          <Actions />
        </div>
      </section>
    </>
  );
}
