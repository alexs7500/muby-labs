'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Palette,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import {
  DESIGN_REFERENCE_CATEGORIES,
  DesignReference,
  VERIFIED_DESIGN_REFERENCES,
} from '@/lib/designReferences';

interface ProjectConfiguratorProps {
  dict: Dictionary;
  initialReferenceSlug?: string;
  initialCategory?: string;
}

export const ProjectConfigurator: React.FC<ProjectConfiguratorProps> = ({
  dict,
  initialReferenceSlug,
  initialCategory,
}) => {
  const cfg = dict.configurator;
  const isEs = dict.locale === 'es';

  const [step, setStep] = useState<number>(1);
  const [references, setReferences] = useState<DesignReference[]>(VERIFIED_DESIGN_REFERENCES);
  const [refFilter, setRefFilter] = useState<string>('ALL');

  // Step 1: Reference
  const [selectedRefSlug, setSelectedRefSlug] = useState<string>(
    initialReferenceSlug || VERIFIED_DESIGN_REFERENCES[0].slug
  );

  // Step 2: Business
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState<string>(
    initialCategory || DESIGN_REFERENCE_CATEGORIES[0].key
  );
  const [country, setCountry] = useState('');
  const [companyStage, setCompanyStage] = useState(cfg.companyStages[0]);
  const [businessSummary, setBusinessSummary] = useState('');

  // Step 3: Visual Style
  const [visualStyle, setVisualStyle] = useState(cfg.visualStyles[0].id);

  // Step 4: Features
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    cfg.featureOptions[0],
    cfg.featureOptions[8],
  ]);

  // Step 5: Colors & Languages
  const [selectedPaletteId, setSelectedPaletteId] = useState(cfg.palettes[0].id);
  const [customPrimaryColor, setCustomPrimaryColor] = useState(cfg.palettes[0].accent);
  const [selectedLanguage, setSelectedLanguage] = useState(cfg.languageOptions[2]);

  // Step 6: Modifications
  const [modifications, setModifications] = useState('');

  // Step 7: Budget
  const [budget, setBudget] = useState(cfg.budgetOptions[2]);

  // Step 8: Contact
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [contactMethod, setContactMethod] = useState(cfg.contactMethods[0]);

  // Anti-spam & submit states
  const [honeypot, setHoneypot] = useState('');
  const startedAtRef = useRef<number | null>(null);
  const [stepError, setStepError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    savedToSupabase: boolean;
    emailSent: boolean;
    missingIntegrations: string[];
  } | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/design-references', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.references) && data.references.length > 0) {
          setReferences(data.references as DesignReference[]);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const selectedRef =
    selectedRefSlug === 'custom'
      ? null
      : references.find((r) => r.slug === selectedRefSlug) || null;

  const activePalette =
    cfg.palettes.find((p) => p.id === selectedPaletteId) || cfg.palettes[0];

  const activeVisualStyle =
    cfg.visualStyles.find((v) => v.id === visualStyle) || cfg.visualStyles[0];

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((item) => item !== feat) : [...prev, feat]
    );
  };

  const validateCurrentStep = (targetStep: number): boolean => {
    setStepError(null);
    if (targetStep === 2) {
      if (!businessName.trim() || !country.trim()) {
        setStepError(cfg.errors.businessRequired);
        return false;
      }
    }
    if (targetStep === 6) {
      if (modifications.trim().length < 15) {
        setStepError(cfg.errors.minModifications);
        return false;
      }
    }
    if (targetStep === 8) {
      if (!fullName.trim() || !email.trim() || !phone.trim()) {
        setStepError(cfg.errors.contactRequired);
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setStepError(cfg.errors.invalidEmail);
        return false;
      }
    }
    return true;
  };

  const goNext = () => {
    if (!validateCurrentStep(step)) return;
    setStep((prev) => Math.min(10, prev + 1));
  };

  const goBack = () => {
    setStepError(null);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep(2) || !validateCurrentStep(6) || !validateCurrentStep(8)) {
      return;
    }

    setSubmitting(true);
    setStepError(null);

    const structuredDescription = [
      `[CONFIGURATOR REQUEST]`,
      `Reference: ${selectedRef ? `${selectedRef.name} (${selectedRef.original_url})` : '100% Custom'}`,
      `Industry: ${industry} | Stage: ${companyStage}`,
      `Business Summary: ${businessSummary.trim() || 'N/A'}`,
      `Visual Style: ${activeVisualStyle.title}`,
      `Features: ${selectedFeatures.join(', ') || 'None specified'}`,
      `Palette: ${activePalette.name} | Custom Primary: ${customPrimaryColor}`,
      `Website Languages: ${selectedLanguage}`,
      `Modifications: ${modifications.trim()}`,
    ].join('\n');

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
          service: selectedRef ? `${selectedRef.category} (${selectedRef.name})` : industry,
          projectDescription: structuredDescription,
          estimatedBudget: budget,
          contactMethod,
          language: dict.locale,
          website_url: honeypot,
          startedAt: startedAtRef.current,
          requestSource: 'configurator',
          referenceSlug: selectedRef?.slug || undefined,
          referenceName: selectedRef?.name || undefined,
          configuratorData: {
            industry,
            companyStage,
            visualStyle: activeVisualStyle.title,
            selectedFeatures,
            paletteName: activePalette.name,
            customPrimaryColor,
            targetLanguages: selectedLanguage,
            modifications: modifications.trim(),
          },
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setStepError(data.error || cfg.errors.contactRequired);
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
      setStepError(cfg.errors.contactRequired);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredRefs =
    refFilter === 'ALL'
      ? references
      : references.filter((r) => r.category === refFilter);

  const currentStepInfo = cfg.steps[step - 1];

  return (
    <section className="py-16 lg:py-24 bg-[#F8FAFC] min-h-[82vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{cfg.eyebrow}</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#101827] tracking-tight">
            {cfg.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">{cfg.subtitle}</p>
        </div>

        {/* 10-Step Progress Bar & Stepper Pills */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#2563EB]">
              {cfg.stepOfLabel} {step} / 10 — {currentStepInfo.title}
            </span>
            <span className="text-slate-500">{step * 10}%</span>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-[#2563EB] transition-all duration-300"
              style={{ width: `${step * 10}%` }}
            />
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 pt-1">
            {cfg.steps.map((s, idx) => {
              const sNum = idx + 1;
              const isCurrent = step === sNum;
              const isPast = step > sNum;
              return (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => {
                    if (sNum < step && !submitResult) {
                      setStepError(null);
                      setStep(sNum);
                    }
                  }}
                  disabled={sNum > step || Boolean(submitResult)}
                  title={s.title}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                    isCurrent
                      ? 'bg-[#101827] text-white'
                      : isPast
                      ? 'bg-blue-50 text-[#2563EB] hover:bg-blue-100 cursor-pointer'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {isPast ? <Check className="w-3 h-3" /> : <span>{sNum}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Container */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-9 shadow-sm space-y-6">
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {!submitResult && (
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#101827]">
                {step}. {currentStepInfo.title}
              </h2>
              <p className="text-sm text-slate-500 mt-1">{currentStepInfo.subtitle}</p>
            </div>
          )}

          {stepError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{stepError}</span>
            </div>
          )}

          {/* STEP 1: Select Reference */}
          {step === 1 && !submitResult && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRefFilter('ALL')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    refFilter === 'ALL'
                      ? 'bg-[#101827] text-white border-[#101827]'
                      : 'bg-[#F8FAFC] text-slate-600 border-slate-200'
                  }`}
                >
                  {dict.exploreDesigns.allCategories}
                </button>
                {DESIGN_REFERENCE_CATEGORIES.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setRefFilter(c.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      refFilter === c.key
                        ? 'bg-[#2563EB] text-white border-[#2563EB]'
                        : 'bg-[#F8FAFC] text-slate-600 border-slate-200'
                    }`}
                  >
                    {isEs ? c.labelEs : c.labelEn}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedRefSlug('custom')}
                  className={`p-5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    selectedRefSlug === 'custom'
                      ? 'border-[#2563EB] bg-blue-50/70 ring-2 ring-blue-500/20'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#101827] text-white text-[10px] font-bold">
                      CUSTOM
                    </span>
                    <h3 className="text-base font-bold text-[#101827]">
                      {cfg.noReferenceOptionTitle}
                    </h3>
                    <p className="text-xs text-slate-600">{cfg.noReferenceOptionDesc}</p>
                  </div>
                </button>

                {filteredRefs.map((ref) => {
                  const selected = selectedRefSlug === ref.slug;
                  return (
                    <button
                      key={ref.id}
                      type="button"
                      onClick={() => {
                        setSelectedRefSlug(ref.slug);
                        setIndustry(ref.category);
                      }}
                      className={`rounded-xl border overflow-hidden text-left transition-all cursor-pointer flex flex-col ${
                        selected
                          ? 'border-[#2563EB] ring-2 ring-blue-500/25 bg-blue-50/40'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="relative h-32 w-full bg-[#101827]">
                        <Image
                          src={ref.preview_image}
                          alt={ref.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-bold">
                          {ref.category}
                        </span>
                      </div>
                      <div className="p-4 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#101827]">{ref.name}</span>
                          {selected && <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />}
                        </div>
                        <span className="text-[11px] text-slate-500 block">
                          {isEs ? ref.country_es : ref.country_en}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: Business Info */}
          {step === 2 && !submitResult && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  {cfg.labels.businessName} *
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder={cfg.labels.businessNamePlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  {cfg.labels.industry} *
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                >
                  {DESIGN_REFERENCE_CATEGORIES.map((c) => (
                    <option key={c.key} value={c.key}>
                      {isEs ? c.labelEs : c.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  {cfg.labels.country} *
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder={cfg.labels.countryPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  {cfg.labels.companyStage}
                </label>
                <select
                  value={companyStage}
                  onChange={(e) => setCompanyStage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                >
                  {cfg.companyStages.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  {cfg.labels.businessSummary}
                </label>
                <textarea
                  rows={3}
                  value={businessSummary}
                  onChange={(e) => setBusinessSummary(e.target.value)}
                  placeholder={cfg.labels.businessSummaryPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>
            </div>
          )}

          {/* STEP 3: Visual Style */}
          {step === 3 && !submitResult && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cfg.visualStyles.map((st) => {
                const active = visualStyle === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setVisualStyle(st.id)}
                    className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#2563EB] bg-blue-50/70 ring-2 ring-blue-500/20'
                        : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-base font-bold text-[#101827]">{st.title}</span>
                      {active && <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600">{st.desc}</p>
                  </button>
                );
              })}
            </div>
          )}

          {/* STEP 4: Features */}
          {step === 4 && !submitResult && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {cfg.featureOptions.map((feat) => {
                const checked = selectedFeatures.includes(feat);
                return (
                  <button
                    key={feat}
                    type="button"
                    onClick={() => toggleFeature(feat)}
                    className={`p-4 rounded-xl border text-left text-xs sm:text-sm font-semibold flex items-center justify-between gap-3 transition-all cursor-pointer ${
                      checked
                        ? 'border-[#2563EB] bg-blue-50 text-[#101827]'
                        : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span>{feat}</span>
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        checked ? 'bg-[#2563EB] text-white' : 'bg-white border border-slate-300'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* STEP 5: Colors & Languages */}
          {step === 5 && !submitResult && (
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-3">
                  {cfg.labels.palette}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {cfg.palettes.map((pal) => {
                    const active = selectedPaletteId === pal.id;
                    return (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => {
                          setSelectedPaletteId(pal.id);
                          setCustomPrimaryColor(pal.accent);
                        }}
                        className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#2563EB] bg-blue-50/70 ring-2 ring-blue-500/20'
                            : 'border-slate-200 bg-[#F8FAFC]'
                        }`}
                      >
                        <div className="flex gap-2 mb-3">
                          <span
                            className="w-7 h-7 rounded-md border border-slate-200"
                            style={{ backgroundColor: pal.primary }}
                          />
                          <span
                            className="w-7 h-7 rounded-md border border-slate-200"
                            style={{ backgroundColor: pal.accent }}
                          />
                          <span
                            className="w-7 h-7 rounded-md border border-slate-200"
                            style={{ backgroundColor: pal.bg }}
                          />
                        </div>
                        <span className="text-xs font-bold text-[#101827] block">{pal.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Palette className="w-5 h-5 text-[#2563EB]" />
                    <div>
                      <span className="text-xs font-bold text-[#101827] block">
                        {cfg.labels.customPrimaryColor}
                      </span>
                      <span className="text-xs font-mono text-slate-500">{customPrimaryColor}</span>
                    </div>
                  </div>
                  <input
                    type="color"
                    value={customPrimaryColor}
                    onChange={(e) => setCustomPrimaryColor(e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer border-0 bg-transparent"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    {cfg.labels.languages}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {cfg.languageOptions.map((langOpt) => (
                      <button
                        key={langOpt}
                        type="button"
                        onClick={() => setSelectedLanguage(langOpt)}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          selectedLanguage === langOpt
                            ? 'bg-[#101827] text-white border-[#101827]'
                            : 'bg-[#F8FAFC] text-slate-700 border-slate-200'
                        }`}
                      >
                        {langOpt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: Modifications */}
          {step === 6 && !submitResult && (
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">
                {cfg.labels.modifications} *
              </label>
              <textarea
                rows={5}
                value={modifications}
                onChange={(e) => setModifications(e.target.value)}
                placeholder={cfg.labels.modificationsPlaceholder}
                className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          )}

          {/* STEP 7: Budget */}
          {step === 7 && !submitResult && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {cfg.budgetOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBudget(opt)}
                  className={`p-4 rounded-xl border text-left text-sm font-bold transition-all cursor-pointer flex items-center justify-between ${
                    budget === opt
                      ? 'border-[#2563EB] bg-blue-50 text-[#2563EB] ring-2 ring-blue-500/20'
                      : 'border-slate-200 bg-[#F8FAFC] text-[#101827]'
                  }`}
                >
                  <span>{opt}</span>
                  {budget === opt && <CheckCircle2 className="w-4 h-4" />}
                </button>
              ))}
            </div>
          )}

          {/* STEP 8: Contact Details */}
          {step === 8 && !submitResult && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  {cfg.labels.fullName} *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={cfg.labels.fullNamePlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  {cfg.labels.email} *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={cfg.labels.emailPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  {cfg.labels.phone} *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={cfg.labels.phonePlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  {cfg.labels.contactMethod}
                </label>
                <select
                  value={contactMethod}
                  onChange={(e) => setContactMethod(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                >
                  {cfg.contactMethods.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* STEP 9 & STEP 10: Review Summary & Submit */}
          {(step === 9 || step === 10) && !submitResult && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    stepJump: 1,
                    label: cfg.labels.selectedReference,
                    value: selectedRef
                      ? `${selectedRef.name} (${selectedRef.category})`
                      : cfg.noReferenceOptionTitle,
                  },
                  {
                    stepJump: 2,
                    label: cfg.labels.businessName,
                    value: `${businessName} · ${industry} (${country})`,
                  },
                  {
                    stepJump: 3,
                    label: cfg.labels.visualStyle,
                    value: activeVisualStyle.title,
                  },
                  {
                    stepJump: 5,
                    label: `${cfg.labels.palette} & ${cfg.labels.languages}`,
                    value: `${activePalette.name} (${customPrimaryColor}) · ${selectedLanguage}`,
                  },
                  {
                    stepJump: 7,
                    label: cfg.labels.budget,
                    value: budget,
                  },
                  {
                    stepJump: 8,
                    label: cfg.labels.fullName,
                    value: `${fullName} · ${email} · ${phone} (${contactMethod})`,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start justify-between gap-3"
                  >
                    <div className="text-xs space-y-1">
                      <span className="font-bold text-slate-500 uppercase block">{row.label}</span>
                      <span className="font-semibold text-[#101827] block">{row.value}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(row.stepJump)}
                      className="text-xs font-bold text-[#2563EB] hover:underline shrink-0 cursor-pointer"
                    >
                      {cfg.editLabel}
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-500 uppercase">{cfg.labels.features}</span>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="font-bold text-[#2563EB] hover:underline cursor-pointer"
                  >
                    {cfg.editLabel}
                  </button>
                </div>
                <p className="text-[#101827] font-medium">
                  {selectedFeatures.join(' • ') || '—'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-500 uppercase">
                    {cfg.labels.modifications}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(6)}
                    className="font-bold text-[#2563EB] hover:underline cursor-pointer"
                  >
                    {cfg.editLabel}
                  </button>
                </div>
                <p className="text-[#101827] whitespace-pre-wrap">{modifications}</p>
              </div>

              {step === 10 && (
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-center gap-2.5 text-xs text-[#101827]">
                  <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>{dict.contact.securityNote}</span>
                </div>
              )}
            </div>
          )}

          {/* Submitted State */}
          {submitResult && (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#101827]">{cfg.successTitle}</h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto">
                {cfg.successMessage}
              </p>

              {submitResult.missingIntegrations.length > 0 && (
                <div className="max-w-lg mx-auto p-4 rounded-xl bg-amber-50 border border-amber-200 text-left text-xs text-amber-900 space-y-1">
                  <p className="font-semibold">{dict.contact.configNotePrefix}</p>
                  <p>{submitResult.missingIntegrations.join(', ')}</p>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setSubmitResult(null);
                  setStep(1);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#101827] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {cfg.startAnotherLabel}
              </button>
            </div>
          )}

          {/* Footer Navigation Controls */}
          {!submitResult && (
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 1 || submitting}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 disabled:opacity-40 border border-slate-200 text-sm font-semibold text-[#101827] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{cfg.backLabel}</span>
              </button>

              {step < 10 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold shadow-xs cursor-pointer"
                >
                  <span>{cfg.nextLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold shadow-sm cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{cfg.submittingLabel}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{cfg.submitLabel}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
