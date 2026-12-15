import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS, SOCIAL } from '../config/site';
import { useI18n } from '../i18n/I18nContext';
import { buildPath } from '../data/routes';
import { Wordmark } from './Navbar';
import { trackEvent } from '../utils/analytics';

export function Footer({ minimal, onOpenConsent }) {
  const {
    lang,
    ui: { footer, nav, brand },
  } = useI18n();
  const link = (path, label) => <Link to={buildPath(lang, path)}>{label}</Link>;
  return (
    <footer className="site-footer">
      <div className="wrap">
        {!minimal && (
          <div className="footer-cols">
            <div>
              <Wordmark />
              <p>{footer.summary}</p>
            </div>
            <div>
              <h2>{footer.quickLinksTitle}</h2>
              {link('about', nav.about)}
              {link('projects', nav.projects)}
              {link('guides', nav.guides)}
              {link('contact', nav.contact)}
            </div>
            <div>
              <h2>{nav.services}</h2>
              {link('services', nav.services)}
              {link('residential-fabrication', nav.residential)}
              {link('commercial-industrial-fabrication', nav.industrial)}
              {link('partnerships', nav.partnerships)}
            </div>
            <div>
              <h2>{footer.contactTitle}</h2>
              <a
                href={BUSINESS.phoneHref}
                onClick={() => trackEvent('phone_click', { context: 'footer' })}
              >
                <Phone />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.emailHref}
                onClick={() => trackEvent('email_click', { context: 'footer' })}
              >
                <Mail />
                {BUSINESS.email}
              </a>
              <a href={SOCIAL.instagramProfileUrl} target="_blank" rel="noopener noreferrer">
                <Instagram />@{SOCIAL.instagramHandle}
              </a>
              <span>
                <MapPin />
                {brand.locationValue}
              </span>
            </div>
          </div>
        )}
        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} {footer.copyright}
          </span>
          {link('privacy-policy', footer.privacyLink)}
          <button onClick={onOpenConsent}>{footer.consentSettings}</button>
        </div>
      </div>
    </footer>
  );
}
