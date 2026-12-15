import { Mail, MessageCircle } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { trackEvent } from '../utils/analytics';

const hint = {
  en: 'Review and send the message in WhatsApp or your email app. You can attach a photo there.',
  mr: 'व्हॉट्सअ‍ॅप किंवा ईमेलमध्ये संदेश तपासून पाठवा. तिथे फोटो जोडता येईल.',
  hi: 'व्हाट्सएप या ईमेल में संदेश देखकर भेजें। वहाँ फोटो भी जोड़ सकते हैं।',
};

export function openInquiry(channel, href, context) {
  trackEvent(channel + '_click', { context });
  if (channel === 'whatsapp') window.open(href, '_blank', 'noopener,noreferrer');
  else window.location.href = href;
}

export function InquiryActions({ enabled, status, label }) {
  const { ui, lang } = useI18n();
  const busy = status === 'submitting';
  return (
    <div className="pt-3">
      <div className="flex flex-wrap gap-3">
        {enabled && (
          <button
            type="submit"
            value="online"
            disabled={busy}
            className="hot px-5 py-3 text-sm font-bold disabled:opacity-60"
          >
            {busy ? ui.forms.common.submitting : label}
          </button>
        )}
        <button
          type="submit"
          value="whatsapp"
          disabled={busy}
          className="inline-flex items-center gap-2 bg-[#146b45] hover:bg-[#105438] text-white font-bold text-sm px-5 py-3"
        >
          <MessageCircle size={18} />
          {ui.forms.quote.whatsappAltBtn}
        </button>
        <button
          type="submit"
          value="email"
          disabled={busy}
          className="inline-flex items-center gap-2 border border-graphite-600 hover:bg-graphite-900 hover:text-white font-bold text-sm px-5 py-3"
        >
          <Mail size={18} />
          {ui.forms.quote.emailAltBtn}
        </button>
      </div>
      <p className="mt-3 text-xs text-steel-500">{hint[lang]}</p>
    </div>
  );
}
