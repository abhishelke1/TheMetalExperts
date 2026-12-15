import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ANALYTICS } from '../config/site';
import { getStoredConsent, initializeTrackingScripts, saveConsent } from '../utils/analytics';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ConsentBanner } from './ConsentBanner';

export function Layout({ children, minimal = false }) {
  const { pathname } = useLocation();
  const [consentOpen, setConsentOpen] = useState(false);

  // Scroll to top cleanly on route transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  // Check stored consent on first mount; only prompt automatically when third-party tags are configured
  useEffect(() => {
    const hasConfiguredTags = Boolean(
      ANALYTICS.ga4Id || ANALYTICS.gtmId || ANALYTICS.googleAdsId || ANALYTICS.metaPixelId
    );
    const existing = getStoredConsent();
    if (!existing && hasConfiguredTags) {
      setConsentOpen(true);
    } else if (existing) {
      initializeTrackingScripts(existing);
    }
  }, []);

  const handleAcceptAll = () => {
    saveConsent({ analytics: true, marketing: true });
    setConsentOpen(false);
  };

  const handleEssentialOnly = () => {
    saveConsent({ analytics: false, marketing: false });
    setConsentOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-graphite-900">
      <Navbar minimal={minimal} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer minimal={minimal} onOpenConsent={() => setConsentOpen(true)} />
      <ConsentBanner
        isOpen={consentOpen}
        onAcceptAll={handleAcceptAll}
        onEssentialOnly={handleEssentialOnly}
        onClose={() => setConsentOpen(false)}
      />
    </div>
  );
}
