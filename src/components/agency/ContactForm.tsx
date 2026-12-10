'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle
} from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { PUBLIC_CONFIG } from '@/lib/config';

interface ContactFormProps {
  dict: Dictionary;
  initialService?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ dict, initialService }) => {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const service = selectedService ?? initialService ?? dict.contact.serviceOptions[0];
  const [projectDescription, setProjectDescription] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState(
    dict.contact.budgetOptions[1]
  );
  const [contactMethod, setContactMethod] = useState(
    dict.contact.contactMethods[0]
  );
  const [honeypot, setHoneypot] = useState('');
  const startedAtRef = useRef<number | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<{
    savedToSupabase: boolean;
    emailSent: boolean;
    missingIntegrations: string[];
  } | null>(null);

  const validateClient = (): string | null => {
    if (
      !fullName.trim() ||
      !businessName.trim() ||
      !email.trim() ||
      !country.trim() ||
      !phone.trim()
    ) {
      return dict.contact.validationErrors.required;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return dict.contact.validationErrors.email;
    }
    if (projectDescription.trim().length < 20) {
      return dict.contact.validationErrors.minDescription;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const clientError = validateClient();
    if (clientError) {
      setErrorMsg(clientError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          businessName: businessName.trim(),
          email: email.trim(),
          country: country.trim(),
          phone: phone.trim(),
          service,
          projectDescription: projectDescription.trim(),
          estimatedBudget,
          contactMethod,
          language: dict.locale,
          website_url: honeypot,
          startedAt: startedAtRef.current,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.error || dict.contact.validationErrors.required);
        return;
      }

      setSubmitResult({
        savedToSupabase: Boolean(data.savedToSupabase),
        emailSent: Boolean(data.emailSent),
        missingIntegrations: Array.isArray(data.missingIntegrations)
          ? data.missingIntegrations
          : [],
      });
    } catch {
      setErrorMsg(dict.contact.validationErrors.required);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] block">
            {dict.contact.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101827] tracking-tight">
            {dict.contact.title}
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            {dict.contact.subtitle}
          </p>
        </div>

        <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-10 shadow-sm">
          {submitResult ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-[#101827]">
                {dict.contact.successTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto">
                {dict.contact.successMessage}
              </p>

              {submitResult.missingIntegrations.length > 0 && (
                <div className="max-w-lg mx-auto mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-left text-xs text-amber-900 space-y-1">
                  <p className="font-semibold">{dict.contact.configNotePrefix}</p>
                  <p>
                    {submitResult.missingIntegrations.join(', ')}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setSubmitResult(null);
                  setFullName('');
                  setBusinessName('');
                  setEmail('');
                  setCountry('');
                  setPhone('');
                  setProjectDescription('');
                }}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#101827] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors cursor-pointer"
              >
                {dict.contact.submitLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field hidden from users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url">Website</label>
                <input
                  id="website_url"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    {dict.contact.fields.fullName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={dict.contact.fields.fullNamePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    {dict.contact.fields.businessName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder={dict.contact.fields.businessNamePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    {dict.contact.fields.email} *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={dict.contact.fields.emailPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    {dict.contact.fields.country} *
                  </label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder={dict.contact.fields.countryPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    {dict.contact.fields.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={dict.contact.fields.phonePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    {dict.contact.fields.service} *
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15"
                  >
                    {dict.contact.serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    {initialService &&
                      !dict.contact.serviceOptions.includes(initialService) && (
                        <option value={initialService}>{initialService}</option>
                      )}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    {dict.contact.fields.estimatedBudget} *
                  </label>
                  <select
                    value={estimatedBudget}
                    onChange={(e) => setEstimatedBudget(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15"
                  >
                    {dict.contact.budgetOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    {dict.contact.fields.contactMethod} *
                  </label>
                  <select
                    value={contactMethod}
                    onChange={(e) => setContactMethod(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15"
                  >
                    {dict.contact.contactMethods.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  {dict.contact.fields.projectDescription} *
                </label>
                <textarea
                  rows={4}
                  required
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder={dict.contact.fields.projectDescriptionPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>{dict.contact.securityNote}</span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  {PUBLIC_CONFIG.whatsappNumber && (
                    <a
                      href={`https://wa.me/${PUBLIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                        dict.whatsapp.defaultMessage
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-all"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>WhatsApp (+51 921 751 075)</span>
                    </a>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{dict.contact.submittingLabel}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{dict.contact.submitLabel}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
