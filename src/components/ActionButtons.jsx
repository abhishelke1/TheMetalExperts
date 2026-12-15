import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone, ArrowRight } from 'lucide-react';
import { BUSINESS } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function PrimaryQuoteButton({ to, children, className = '', onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`chamfer-btn inline-flex items-center justify-center gap-2.5 bg-spark-500 hover:bg-spark-400 text-graphite-950 font-bold tracking-wide text-sm px-6 py-3.5 transition-colors ${className}`}
    >
      <span>{children}</span>
      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </Link>
  );
}

export function SecondaryLinkButton({ to, children, theme = 'dark', className = '' }) {
  const styles =
    theme === 'dark'
      ? 'border-steel-400 text-warm-100 hover:border-warm-100 hover:bg-graphite-800'
      : 'border-graphite-900 text-graphite-900 hover:bg-graphite-900 hover:text-warm-100';

  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 border font-semibold text-sm px-6 py-3.5 transition-colors ${styles} ${className}`}
    >
      <span>{children}</span>
    </Link>
  );
}

export function WhatsAppActionLink({
  message,
  label,
  trackingContext = 'general',
  variant = 'solid',
  className = '',
}) {
  const href = buildWhatsAppUrl(message);

  const variantClasses =
    variant === 'solid'
      ? 'bg-[#1D6B44] hover:bg-[#175837] text-white border border-[#1D6B44]'
      : variant === 'outline-dark'
      ? 'border border-steel-400 text-warm-100 hover:border-[#4CC38A] hover:text-[#4CC38A]'
      : 'border border-graphite-900 text-graphite-900 hover:bg-[#1D6B44] hover:text-white hover:border-[#1D6B44]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { context: trackingContext })}
      className={`inline-flex items-center justify-center gap-2 font-semibold text-sm px-5 py-3 transition-colors ${variantClasses} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function PhoneActionLink({ label, trackingContext = 'general', theme = 'dark', className = '' }) {
  const styles =
    theme === 'dark'
      ? 'border-graphite-700 bg-graphite-800 text-warm-100 hover:border-spark-500'
      : 'border-warm-rule bg-warm-50 text-graphite-900 hover:border-graphite-900';

  return (
    <a
      href={BUSINESS.phoneHref}
      onClick={() => trackEvent('phone_click', { context: trackingContext })}
      className={`inline-flex items-center justify-center gap-2 border font-mono text-sm font-medium px-5 py-3 transition-colors ${styles} ${className}`}
    >
      <Phone className="w-4 h-4 text-spark-500 shrink-0" aria-hidden="true" />
      <span>{label || BUSINESS.phoneDisplay}</span>
    </a>
  );
}

export function EmailActionLink({ label, trackingContext = 'general', theme = 'dark', className = '' }) {
  const styles =
    theme === 'dark'
      ? 'border-graphite-700 bg-graphite-800 text-warm-100 hover:border-spark-500'
      : 'border-warm-rule bg-warm-50 text-graphite-900 hover:border-graphite-900';

  return (
    <a
      href={BUSINESS.emailHref}
      onClick={() => trackEvent('email_click', { context: trackingContext })}
      className={`inline-flex items-center justify-center gap-2 border font-mono text-xs sm:text-sm font-medium px-4 py-3 transition-colors ${styles} ${className}`}
    >
      <Mail className="w-4 h-4 text-spark-500 shrink-0" aria-hidden="true" />
      <span>{label || BUSINESS.email}</span>
    </a>
  );
}
