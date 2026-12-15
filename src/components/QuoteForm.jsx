import { InquiryActions, openInquiry } from './InquiryActions';
import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Upload } from 'lucide-react';
import { FORMS } from '../config/site';
import { SERVICES } from '../data/services';
import { useI18n } from '../i18n/I18nContext';
import { buildEmailOrderUrl, buildQuoteWhatsAppMessage, formatQuoteLines } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function QuoteForm({ defaultService = '', trackingSource = 'quote_page' }) {
  const { lang, ui } = useI18n();
  const f = ui.forms.quote;
  const errText = ui.forms.common.errors;

  const [values, setValues] = useState({
    name: '',
    phone: '',
    customerType: f.customerTypes[0]?.value || 'homeowner',
    service: '',
    location: '',
    dimensions: '',
    description: '',
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  useEffect(() => {
    if (SERVICES.some((s) => s.slug === defaultService)) {
      setValues((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  const validate = () => {
    const nextErrors = {};
    if (values.name.trim().length < 2) nextErrors.name = errText.nameRequired;

    const cleanDigits = values.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
    if (cleanDigits.length !== 10) {
      nextErrors.phone = errText.phoneRequired;
    }

    if (!values.customerType) nextErrors.customerType = errText.customerTypeRequired;
    if (!values.service) nextErrors.service = errText.serviceRequired;
    if (values.location.trim().length < 2) nextErrors.location = errText.locationRequired;
    if (values.description.trim().length < 6) nextErrors.description = errText.descriptionRequired;

    if (photoFile) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(photoFile.type)) {
        nextErrors.photo = errText.fileInvalidType;
      } else if (photoFile.size > FORMS.maxUploadBytes) {
        nextErrors.photo = errText.fileTooLarge;
      }
    }
    return nextErrors;
  };

  const selectedServiceObj = SERVICES.find((s) => s.slug === values.service);
  const selectedServiceLabel = selectedServiceObj
    ? (selectedServiceObj[lang] || selectedServiceObj.en).title
    : values.service;

  const selectedCustomerLabel =
    f.customerTypes.find((c) => c.value === values.customerType)?.label || values.customerType;

  const buildQuoteFieldsPayload = () => ({
    name: values.name.trim(),
    phone: values.phone.trim(),
    customerType: selectedCustomerLabel,
    service: selectedServiceLabel,
    location: values.location.trim(),
    dimensions: values.dimensions.trim(),
    description: values.description.trim(),
    hasPhoto: Boolean(photoFile),
  });

  const getWhatsAppHref = () =>
    buildQuoteWhatsAppMessage({
      lang,
      fields: buildQuoteFieldsPayload(),
      labels: f.waLabels,
    });

  const getEmailHref = () =>
    buildEmailOrderUrl({
      subject: `${f.waLabels.waHeader} (${selectedServiceLabel})`,
      bodyLines: formatQuoteLines({
        fields: buildQuoteFieldsPayload(),
        labels: f.waLabels,
      }),
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    const firstError = Object.keys(validationErrors)[0];
    if (firstError) {
      document
        .getElementById('quote-' + (firstError === 'customerType' ? 'customer-type' : firstError))
        ?.focus();
      return;
    }
    const channel = e.nativeEvent.submitter?.value || (FORMS.quoteEndpoint ? 'online' : 'whatsapp');
    if (channel !== 'online') {
      const href = channel === 'whatsapp' ? getWhatsAppHref() : getEmailHref();
      openInquiry(channel, href, trackingSource);
      return;
    }

    setStatus('submitting');
    try {
      const formData = new FormData();
      formData.append('form_type', 'quotation_request');
      formData.append('language', lang);
      formData.append('source', trackingSource);
      formData.append('name', values.name.trim());
      formData.append('phone', values.phone.trim());
      formData.append('customerType', selectedCustomerLabel);
      formData.append('service', selectedServiceLabel);
      formData.append('location', values.location.trim());
      formData.append('dimensions', values.dimensions.trim());
      formData.append('description', values.description.trim());
      if (photoFile) {
        formData.append('reference_photo', photoFile);
      }

      const res = await fetch(FORMS.quoteEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (!res.ok) throw new Error('Submission failed');
      setStatus('success');
      trackEvent('quote_form_submit', { service: values.service, source: trackingSource });
    } catch {
      setStatus('error');
    }
  };

  const handleField = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setPhotoFile(file);
    if (errors.photo) setErrors((prev) => ({ ...prev, photo: undefined }));
  };

  return (
    <div className="bg-warm-50 border border-graphite-900 p-6 sm:p-8 space-y-6">
      <div>
        <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold text-graphite-900 mb-2">
          {f.title}
        </h2>
        <p className="text-sm text-steel-600 leading-relaxed">{f.subtitle}</p>
      </div>

      {Object.keys(errors).length > 0 && (
        <div
          className="border-l-4 border-[#B42318] bg-[#FEF3F2] p-3.5 text-sm text-[#B42318]"
          role="alert"
        >
          {ui.forms.common.validationSummary}
        </div>
      )}

      {status === 'success' && (
        <div className="border-l-4 border-[#1D6B44] bg-[#E8F5EE] p-4 space-y-3" role="status">
          <div className="flex items-center gap-2 font-bold text-[#145333]">
            <CheckCircle2 className="w-5 h-5" />
            <span>{f.successTitle}</span>
          </div>
          <p className="text-sm text-graphite-900">{f.successBody}</p>
          <a
            href={getWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { context: `${trackingSource}_after_submit` })}
            className="inline-flex items-center gap-2 bg-[#1D6B44] hover:bg-[#175837] text-white font-semibold text-xs px-4 py-2.5"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{ui.ctas.sendViaWhatsapp}</span>
          </a>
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
              htmlFor="quote-name"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.name} *
            </label>
            <input
              id="quote-name"
              autoComplete="name"
              type="text"
              value={values.name}
              onChange={handleField('name')}
              placeholder={f.fields.namePlaceholder}
              className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
            />
            {errors.name && <p className="mt-1 text-xs text-[#B42318]">{errors.name}</p>}
          </div>

          <div>
            <label
              htmlFor="quote-phone"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.phone} *
            </label>
            <input
              id="quote-phone"
              autoComplete="tel"
              type="tel"
              value={values.phone}
              onChange={handleField('phone')}
              placeholder={f.fields.phonePlaceholder}
              className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
            />
            {errors.phone && <p className="mt-1 text-xs text-[#B42318]">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="quote-customer-type"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.customerType} *
            </label>
            <select
              id="quote-customer-type"
              value={values.customerType}
              onChange={handleField('customerType')}
              className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
            >
              {f.customerTypes.map((ct) => (
                <option key={ct.value} value={ct.value}>
                  {ct.label}
                </option>
              ))}
            </select>
            {errors.customerType && <p className="mt-1 text-xs text-[#B42318]">{errors.customerType}</p>}
          </div>

          <div>
            <label
              htmlFor="quote-service"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.service} *
            </label>
            <select
              id="quote-service"
              value={values.service}
              onChange={handleField('service')}
              className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
            >
              <option disabled value="">
                — {f.fields.service} —
              </option>
              {SERVICES.map((srv) => {
                const s = srv[lang] || srv.en;
                return (
                  <option key={srv.slug} value={srv.slug}>
                    {s.title}
                  </option>
                );
              })}
            </select>
            {errors.service && <p className="mt-1 text-xs text-[#B42318]">{errors.service}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="quote-location"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.location} *
            </label>
            <input
              id="quote-location"
              type="text"
              value={values.location}
              onChange={handleField('location')}
              placeholder={f.fields.locationPlaceholder}
              className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
            />
            {errors.location && <p className="mt-1 text-xs text-[#B42318]">{errors.location}</p>}
          </div>

          <div>
            <label
              htmlFor="quote-dimensions"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.dimensions}
            </label>
            <input
              id="quote-dimensions"
              type="text"
              value={values.dimensions}
              onChange={handleField('dimensions')}
              placeholder={f.fields.dimensionsPlaceholder}
              className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="quote-description"
            className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
          >
            {f.fields.description} *
          </label>
          <textarea
            id="quote-description"
            rows={4}
            value={values.description}
            onChange={handleField('description')}
            placeholder={f.fields.descriptionPlaceholder}
            className="w-full border border-warm-rule bg-white px-3.5 py-2.5 text-sm text-graphite-900 focus:border-graphite-900"
          />
          {errors.description && <p className="mt-1 text-xs text-[#B42318]">{errors.description}</p>}
        </div>

        {FORMS.quoteEndpoint && (
          <div>
            <label
              htmlFor="quote-photo"
              className="block text-xs font-mono uppercase font-semibold text-graphite-900 mb-1.5"
            >
              {f.fields.photo}{' '}
              <span className="text-steel-500 font-normal">({ui.forms.common.optionalTag})</span>
            </label>
            <label
              htmlFor="quote-photo"
              className="flex items-center gap-3 border border-dashed border-graphite-600 bg-warm-100 hover:bg-warm-200 px-4 py-3 text-sm text-graphite-900 cursor-pointer transition-colors"
            >
              <Upload className="w-4 h-4 text-spark-text shrink-0" aria-hidden="true" />
              <span className="truncate">{photoFile ? photoFile.name : f.fields.photoHelp}</span>
              <input
                id="quote-photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            {errors.photo && <p className="mt-1 text-xs text-[#B42318]">{errors.photo}</p>}
          </div>
        )}

        <InquiryActions enabled={Boolean(FORMS.quoteEndpoint)} status={status} label={f.submitBtn} />
      </form>
    </div>
  );
}
