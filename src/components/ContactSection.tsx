'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  Phone,
  Send,
  Star,
  User,
  Video,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/solarData';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface EnquiryPrefill {
  requirementType?: string;
  systemType?: string;
  message?: string;
  nonce: number;
}

interface ContactSectionProps {
  prefill?: EnquiryPrefill | null;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  requirementType: string;
  systemType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  requirementType?: string;
  systemType?: string;
  message?: string;
}

const REQUIREMENT_OPTIONS = [
  'Home / Residential',
  'Business / Commercial',
  'Agriculture / Farm Pump',
  'Industrial Project',
  'Battery / Inverter Upgrade',
  'UPS / DC Home / CCTV',
];

const SYSTEM_OPTIONS = [
  'Solar Panels',
  'Solar Battery',
  'Solar Inverter',
  'On-Grid System',
  'Off-Grid System',
  'Solar Water Pump Set',
  'UPS (Online/Offline)',
  'DC Home / RO / CCTV',
  'Complete Project Guidance',
];

export const ContactSection: React.FC<ContactSectionProps> = ({ prefill }) => {
  const shouldReduceMotion = useReducedMotion();
  const searchParams = useSearchParams();
  const queryReq = searchParams.get('requirement');
  const querySys = searchParams.get('system');
  const queryMsg = searchParams.get('message');

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    requirementType: REQUIREMENT_OPTIONS[0],
    systemType: SYSTEM_OPTIONS[4],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (queryReq || querySys || queryMsg) {
      setValues((prev) => ({
        ...prev,
        requirementType:
          queryReq && REQUIREMENT_OPTIONS.includes(queryReq) ? queryReq : prev.requirementType,
        systemType: querySys && SYSTEM_OPTIONS.includes(querySys) ? querySys : prev.systemType,
        message: queryMsg || prev.message,
      }));
    }
  }, [queryReq, querySys, queryMsg]);

  useEffect(() => {
    if (!prefill) return;
    setSubmittedData(null);
    setErrors({});
    setSubmitError(null);
    setValues((prev) => ({
      ...prev,
      requirementType: prefill.requirementType || prev.requirementType,
      systemType: prefill.systemType || prev.systemType,
      message: prefill.message || prev.message,
    }));
  }, [prefill]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Enter your full name.';
    }

    const cleanedDigits = form.phone.replace(/[\s\-+()]/g, '').replace(/^91(?=\d{10}$)/, '');
    if (!/^\d{10}$/.test(cleanedDigits)) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }

    if (form.email.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Enter a valid email or leave blank.';
      }
    }

    if (!form.requirementType) {
      nextErrors.requirementType = 'Select a requirement type.';
    }

    if (!form.systemType) {
      nextErrors.systemType = 'Select a system type.';
    }

    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Add a brief note on your requirement.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError('Please fix the highlighted fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...values });
    }, 240);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const buildSubmittedWhatsAppLink = (data: FormValues) => {
    const lines = [
      `Hello ${BUSINESS_INFO.name},`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Requirement Type: ${data.requirementType}`,
      `System Type: ${data.systemType}`,
      `Message: ${data.message}`,
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join('\n'));
  };

  return (
    <section id="contact" className="border-t border-[#162B47]/8 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-[#162B47] sm:text-4xl">
            Have a Question? Talk to Us.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#435B78] sm:text-base">
            Need help choosing a battery or solar system? Tell us what you need and we will help you
            with your enquiry.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Validated Enquiry Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center rounded-2xl border border-[#162B47]/12 bg-[#F4F7FA] p-6 sm:p-8 lg:col-span-7"
          >
            {submittedData ? (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                aria-live="polite"
                className="py-2"
              >
                <div className="flex items-start gap-3 rounded-xl border border-[#27A59A]/35 bg-[#E7F5F3] p-5 text-[#162B47]">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#18756C]" />
                  <div>
                    <h3 className="font-display text-xl font-bold">Enquiry Ready</h3>
                    <p className="mt-1 text-sm text-[#2C435E]">
                      Thank you, <span className="font-semibold">{submittedData.name}</span>. Send
                      your enquiry directly on WhatsApp or call{' '}
                      <a href={BUSINESS_INFO.phoneHref} className="font-semibold underline">
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <dl className="mt-5 divide-y divide-[#162B47]/10 rounded-xl border border-[#162B47]/10 bg-white px-5 py-1 text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#5A708B]">Requirement</dt>
                    <dd className="font-semibold text-[#162B47]">
                      {submittedData.requirementType}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#5A708B]">System</dt>
                    <dd className="font-semibold text-[#162B47]">{submittedData.systemType}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#5A708B]">Phone</dt>
                    <dd className="font-mono font-medium text-[#162B47] tabular-nums">
                      {submittedData.phone}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <motion.a
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    href={buildSubmittedWhatsAppLink(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#162B47] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#203E63]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span>Send via WhatsApp</span>
                  </motion.a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setValues((prev) => ({ ...prev, message: '' }));
                    }}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#162B47]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#162B47] transition-colors hover:bg-[#F4F7FA]"
                  >
                    New Enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold text-[#162B47]"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Your name"
                      className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 text-sm text-[#162B47] placeholder:text-[#6E839B] focus:outline-none ${
                        errors.name
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#162B47]/15 focus:border-[#27A59A]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold text-[#162B47]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      inputMode="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+91 80567 89372"
                      className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 text-sm text-[#162B47] placeholder:text-[#6E839B] focus:outline-none ${
                        errors.phone
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#162B47]/15 focus:border-[#27A59A]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold text-[#162B47]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@example.com"
                      className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 text-sm text-[#162B47] placeholder:text-[#6E839B] focus:outline-none ${
                        errors.email
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#162B47]/15 focus:border-[#27A59A]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-req"
                      className="block text-xs font-semibold text-[#162B47]"
                    >
                      Requirement *
                    </label>
                    <select
                      id="enquiry-req"
                      value={values.requirementType}
                      onChange={(e) => handleChange('requirementType', e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#162B47]/15 bg-white px-3 text-sm text-[#162B47] focus:border-[#27A59A] focus:outline-none"
                    >
                      {REQUIREMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-sys"
                      className="block text-xs font-semibold text-[#162B47]"
                    >
                      System Type *
                    </label>
                    <select
                      id="enquiry-sys"
                      value={values.systemType}
                      onChange={(e) => handleChange('systemType', e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#162B47]/15 bg-white px-3 text-sm text-[#162B47] focus:border-[#27A59A] focus:outline-none"
                    >
                      {SYSTEM_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-msg"
                    className="block text-xs font-semibold text-[#162B47]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="enquiry-msg"
                    rows={3}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Your town, roof, battery or pump requirement..."
                    className={`mt-1.5 w-full rounded-xl border bg-white p-3.5 text-sm text-[#162B47] placeholder:text-[#6E839B] focus:outline-none ${
                      errors.message
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#162B47]/15 focus:border-[#27A59A]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#F2B035] px-6 py-2.5 text-sm font-semibold text-[#0F2038] transition-colors hover:bg-[#E89B2D] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>{isSubmitting ? 'Preparing...' : 'Submit Enquiry'}</span>
                  </motion.button>

                  <motion.a
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    href={buildWhatsAppUrl(
                      `Hello ${BUSINESS_INFO.name}, I have an enquiry about ${values.systemType} (${values.requirementType}).${
                        values.message.trim() ? ` Details: ${values.message.trim()}` : ''
                      }`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#162B47] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#203E63]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span>WhatsApp Chat</span>
                  </motion.a>
                </div>
              </form>
            )}
          </motion.div>

          {/* Right: Direct Contact Details (matches Enquiry Form height) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-5"
          >
            <div className="flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#162B47]/12 bg-[#162B47] p-6 text-white sm:p-7">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Showroom Details</h3>

                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <User className="mt-0.5 h-4 w-4 shrink-0 text-[#3EC0B2]" />
                    <div>
                      <p className="font-semibold text-white">{BUSINESS_INFO.contactPerson}</p>
                      <p className="text-xs text-white/65">Owner &amp; Enquiry Contact</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]" />
                    <div>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-mono text-base font-semibold text-white hover:text-[#F2B035]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      <p className="text-xs text-white/65">Call &amp; WhatsApp</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]" />
                    <div>
                      <p className="font-medium text-white">{BUSINESS_INFO.hoursFull}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]" />
                    <div>
                      <p className="leading-relaxed text-white/95">{BUSINESS_INFO.address}</p>
                      <p className="mt-0.5 text-xs text-white/70">{BUSINESS_INFO.addressNote}</p>
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2B035] hover:underline"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Star className="mt-0.5 h-4 w-4 shrink-0 fill-[#F2B035] text-[#F2B035]" />
                    <div>
                      <p className="font-medium text-white">
                        {BUSINESS_INFO.rating} · {BUSINESS_INFO.ratingSource}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-white/70">
                        {BUSINESS_INFO.ratingNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-5 sm:grid-cols-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#F2B035] px-3.5 py-2 text-xs font-semibold text-[#0F2038] transition-colors hover:bg-[#E89B2D]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BUSINESS_INFO.name}, I would like to enquire about ${values.systemType} (${values.requirementType}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-semibold text-[#0F2038] transition-colors hover:bg-[#20BD5A]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#0F2038]" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#F2B035]" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#F2B035]" />
                  <span>Instagram</span>
                </a>
                <a
                  href={BUSINESS_INFO.facebookVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:col-span-2"
                >
                  <Video className="h-3.5 w-3.5 text-[#F2B035]" />
                  <span>Facebook Promo Clip</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Real Google Maps Embed */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 overflow-hidden rounded-2xl border border-[#162B47]/12 bg-[#F4F7FA]"
        >
          <div className="relative h-[300px] w-full bg-[#E7F5F3] sm:h-[360px]">
            <iframe
              title="MASIMAGAM SOLAR AND BATTERY Location on Google Maps"
              src="https://maps.google.com/maps?q=Masimagam+Solar+%26+Batteries,+Salem+Main+Road,+Opposite+Matha+School,+Thottiyam,+Tamil+Nadu+621215&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#162B47]/10 bg-white px-5 py-4 sm:px-6">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#18756C]" />
              <div>
                <p className="font-display text-sm font-bold text-[#162B47]">
                  {BUSINESS_INFO.name} · {BUSINESS_INFO.shortAddress}
                </p>
                <p className="text-xs text-[#5A708B]">{BUSINESS_INFO.addressNote}</p>
              </div>
            </div>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#162B47] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#203E63]"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#F2B035]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
