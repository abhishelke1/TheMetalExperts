import { InquiryActions, openInquiry } from './InquiryActions';
import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { FORMS } from '../config/site';
import { useI18n } from '../i18n/I18nContext';
import { buildEmailOrderUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function PartnershipForm() {
  const { ui } = useI18n();
  const f = ui.forms.partner;
  const errText = ui.forms.common.errors;

  const [values, setValues] = useState({
    name: '',
    company: '',
    phone: '',
    role: f.roles[0]?.value || 'dealer',
    city: '',
    scope: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const validate = () => {
    const nextErrors = {};
    if (values.name.trim().length < 2) nextErrors.name = errText.nameRequired;
    if (values.company.trim().length < 2) nextErrors.company = errText.companyRequired;
    const digits = values.phone.replace(/\D/g, '');
    if (!/^(91)?\d{10}$/.test(digits)) nextErrors.phone = errText.phoneRequired;
    if (!values.role) nextErrors.role = errText.roleRequired;
    if (values.city.trim().length < 2) nextErrors.city = errText.locationRequired;
    if (values.scope.trim().length < 6) nextErrors.scope = errText.descriptionRequired;
    return nextErrors;
  };

  const roleLabel = f.roles.find((r) => r.value === values.role)?.label || values.role;

  const buildPartnerLines = () => {
    const L = f.waLabels;
    return [
      L.waHeader,
      '',
      `${L.name}: ${values.name}`,
      `${L.company}: ${values.company}`,
      `${L.phone}: ${values.phone}`,
      `${L.role}: ${roleLabel}`,
      `${L.city}: ${values.city}`,
      `${L.scope}: ${values.scope}`,
    ];
  };

  const buildPartnerWaUrl = () => buildWhatsAppUrl(buildPartnerLines().join('\n'));

  const buildPartnerEmailUrl = () =>
    buildEmailOrderUrl({
      subject: `${f.waLabels.waHeader} (${values.company || roleLabel})`,
      bodyLines: buildPartnerLines(),
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    const firstError = Object.keys(validationErrors)[0];
    if (firstError) {
      document.getElementById('partner-' + firstError)?.focus();
      return;
    }
    const channel = e.nativeEvent.submitter?.value || (FORMS.partnerEndpoint ? 'online' : 'whatsapp');
    if (channel !== 'online') {
      const href = channel === 'whatsapp' ? buildPartnerWaUrl() : buildPartnerEmailUrl();
      openInquiry(channel, href, 'partner_form');
      return;
    }

    setStatus('submitting');
    try {
      const formData = new FormData();
      formData.append('form_type', 'dealer_contractor_partnership');
      formData.append('name', values.name.trim());
      formData.append('company', values.company.trim());
      formData.append('phone', values.phone.trim());
      formData.append('role', roleLabel);
      formData.append('city', values.city.trim());
      formData.append('scope', values.scope.trim());

      const res = await fetch(FORMS.partnerEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (!res.ok) throw new Error('Form submission error');
      setStatus('success');
      trackEvent('dealer_inquiry_submit', { role: values.role });
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="bg-warm-50 border border-graphite-900 p-6 sm:p-8 space-y-6">
      <div>
        <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold text-graphite-900 mb-2">
          {f.title}
        </h2>
        <p className="text-sm text-steel-600 leading-relaxed">{f.subtitle}</p>
      </div>

      {status === 'success' && (
        <div className="border-l-4 border-[#1D6B44] bg-[#E8F5EE] p-4 space-y-2" role="status">
          <div className="flex items-center gap-2 font-bold text-[#145333]">
            <CheckCircle2 className="w-5 h-5" />
            <span>{f.successTitle}</span>
          </div>
          <p className="text-sm text-graphite-900">{f.successBody}</p>
        </div>
      )}

      {status === 'error' && (
        <div role="alert" className="text-sm text-red-800 flex gap-2">
          <AlertCircle size={18} />
          {ui.forms.quote.errorBody}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="partner-name"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.name} *
            </label>
            <input
              id="partner-name"
              autoComplete="name"
              type="text"
              value={values.name}
              onChange={handleChange('name')}
              placeholder={f.fields.namePlaceholder}
              className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
            />
            {errors.name && <p className="mt-1 text-xs text-[#B42318]">{errors.name}</p>}
          </div>

          <div>
            <label
              htmlFor="partner-company"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.company} *
            </label>
            <input
              id="partner-company"
              type="text"
              value={values.company}
              onChange={handleChange('company')}
              placeholder={f.fields.companyPlaceholder}
              className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
            />
            {errors.company && <p className="mt-1 text-xs text-[#B42318]">{errors.company}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="partner-phone"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.phone} *
            </label>
            <input
              id="partner-phone"
              autoComplete="tel"
              type="tel"
              value={values.phone}
              onChange={handleChange('phone')}
              placeholder={f.fields.phonePlaceholder}
              className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
            />
            {errors.phone && <p className="mt-1 text-xs text-[#B42318]">{errors.phone}</p>}
          </div>

          <div>
            <label
              htmlFor="partner-role"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.role} *
            </label>
            <select
              id="partner-role"
              value={values.role}
              onChange={handleChange('role')}
              className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
            >
              {f.roles.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
            {errors.role && <p className="mt-1 text-xs text-[#B42318]">{errors.role}</p>}
          </div>
        </div>

        <div>
          <label
            htmlFor="partner-city"
            className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
          >
            {f.fields.city} *
          </label>
          <input
            id="partner-city"
            type="text"
            value={values.city}
            onChange={handleChange('city')}
            placeholder={f.fields.cityPlaceholder}
            className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
          />
          {errors.city && <p className="mt-1 text-xs text-[#B42318]">{errors.city}</p>}
        </div>

        <div>
          <label
            htmlFor="partner-scope"
            className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
          >
            {f.fields.scope} *
          </label>
          <textarea
            id="partner-scope"
            rows={4}
            value={values.scope}
            onChange={handleChange('scope')}
            placeholder={f.fields.scopePlaceholder}
            className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
          />
          {errors.scope && <p className="mt-1 text-xs text-[#B42318]">{errors.scope}</p>}
        </div>

        <InquiryActions enabled={Boolean(FORMS.partnerEndpoint)} status={status} label={f.submitBtn} />
      </form>
    </div>
  );
}
