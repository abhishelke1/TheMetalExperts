import { Link } from 'react-router-dom';
import { ShieldCheck, X } from 'lucide-react';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';

export function ConsentBanner({ isOpen, onAcceptAll, onEssentialOnly, onClose }) {
  const { lang, ui } = useI18n();

  if (!isOpen) return null;

  return (
    <aside
      aria-label={ui.consent.bannerTitle}
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 bg-graphite-950 text-warm-100 border border-graphite-600 p-4 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-spark-400">
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-sm font-bold uppercase tracking-wider">
            {ui.consent.bannerTitle}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={ui.nav.menuClose}
          className="text-steel-400 hover:text-warm-100 p-0.5 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-2 text-xs text-steel-300 leading-relaxed">
        {ui.consent.bannerText}{' '}
        <Link
          to={buildPath(lang, 'privacy-policy')}
          className="text-spark-400 underline underline-offset-2"
        >
          {ui.footer.privacyLink}
        </Link>
        .
      </p>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onAcceptAll}
          className="bg-spark-500 hover:bg-spark-400 text-graphite-950 font-bold text-xs px-3.5 py-2 transition-colors cursor-pointer"
        >
          {ui.consent.acceptAll}
        </button>
        <button
          type="button"
          onClick={onEssentialOnly}
          className="border border-graphite-600 hover:border-steel-300 text-warm-100 text-xs font-semibold px-3.5 py-2 transition-colors cursor-pointer"
        >
          {ui.consent.essentialOnly}
        </button>
      </div>
    </aside>
  );
}
