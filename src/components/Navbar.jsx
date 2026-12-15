import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Menu, Phone, X } from 'lucide-react';
import { BUSINESS, LANGUAGE_LABELS, SUPPORTED_LANGUAGES } from '../config/site';
import { buildPath, switchLanguagePath } from '../data/routes';
import { SERVICES } from '../data/services';
import { useI18n } from '../i18n/I18nContext';
import { trackEvent } from '../utils/analytics';

export function Wordmark() {
  const { lang } = useI18n();
  return (
    <Link className="wordmark" to={buildPath(lang)} aria-label={BUSINESS.name}>
      <img src="/brand/tme-monogram-dark.webp" width="854" height="289" alt="" />
      <span lang="en">
        THE METAL
        <br />
        EXPERTS
      </span>
    </Link>
  );
}

export function Navbar({ minimal }) {
  const { lang, ui, meta } = useI18n();
  const { pathname, search, key } = useLocation();
  const [panel, setPanel] = useState('');
  const header = useRef(null);
  const toggle = (id) => setPanel(panel === id ? '' : id);
  const nav = ui.nav;

  useEffect(() => {
    setPanel('');
  }, [key]);
  useEffect(() => {
    if (!panel) return;
    const outside = (e) => {
      if (!header.current.contains(e.target)) setPanel('');
    };
    const escape = (e) => {
      if (e.key === 'Escape') {
        header.current.querySelector('[aria-expanded="true"]')?.focus();
        setPanel('');
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [panel]);

  return (
    <header ref={header} className="site-header">
      <a className="skip-link" href="#main-content">
        {nav.skipToContent}
      </a>
      <div className="wrap header-row">
        <Wordmark />
        {!minimal && (
          <nav className={panel === 'menu' ? 'primary-nav expanded' : 'primary-nav'}>
            <NavLink to={buildPath(lang)} end>
              {nav.home}
            </NavLink>
            <div className="services-menu">
              <NavLink to={buildPath(lang, 'services')}>{nav.services}</NavLink>
              <button
                aria-label={nav.services}
                aria-expanded={panel === 'services'}
                onClick={() => toggle('services')}
              >
                <ChevronDown size={15} />
              </button>
              {panel === 'services' && (
                <div className="nav-pop">
                  {SERVICES.map((s) => (
                    <Link key={s.slug} to={buildPath(lang, 'services/' + s.slug)}>
                      {s[lang].shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <NavLink to={buildPath(lang, 'projects')}>{nav.projects}</NavLink>
            <NavLink to={buildPath(lang, 'about')}>{nav.about}</NavLink>
            <NavLink to={buildPath(lang, 'contact')}>{nav.contact}</NavLink>
            <Link className="mobile-quote" to={buildPath(lang, 'request-quote')}>
              {nav.quote}
            </Link>
          </nav>
        )}
        <div className="header-actions">
          <div className="languages">
            <button
              onClick={() => toggle('language')}
              aria-label={nav.languageLabel}
              aria-expanded={panel === 'language'}
            >
              <Globe size={18} />
              {meta.code}
              <ChevronDown size={14} />
            </button>
            {panel === 'language' && (
              <div className="nav-pop">
                {SUPPORTED_LANGUAGES.map((l) => (
                  <Link
                    key={l}
                    lang={l}
                    aria-current={lang === l ? 'true' : undefined}
                    to={switchLanguagePath(pathname, l) + search}
                  >
                    {LANGUAGE_LABELS[l].nativeName}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <a
            className="btn hot header-phone"
            aria-label={ui.ctas.callNow}
            href={BUSINESS.phoneHref}
            onClick={() => trackEvent('phone_click', { context: 'header' })}
          >
            <Phone size={17} strokeWidth={2.4} />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
          {!minimal && (
            <button
              className="menu-toggle"
              aria-label={panel === 'menu' ? nav.menuClose : nav.menuOpen}
              aria-expanded={panel === 'menu'}
              onClick={() => toggle('menu')}
            >
              {panel === 'menu' ? <X /> : <Menu />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
