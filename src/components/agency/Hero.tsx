import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Database,
  Globe2,
  Layers,
  Terminal,
  Workflow
} from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';

interface HeroProps {
  dict: Dictionary;
}

export const Hero: React.FC<HeroProps> = ({ dict }) => {
  const locale = dict.locale;
  const moduleIcons = [Globe2, Layers, Workflow];

  return (
    <section className="relative bg-[#F8FAFC] bg-tech-grid border-b border-slate-200/80 overflow-hidden">
      {/* Subtle Blue Ambient Radial Accent */}
      <div className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[#2563EB]/8 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#2563EB] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
              <span>{dict.hero.eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#101827] tracking-tight leading-[1.1]">
              {dict.hero.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {dict.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href={buildLocaleUrl(locale, '/contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm sm:text-base font-semibold shadow-sm transition-all hover:-translate-y-0.5"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={buildLocaleUrl(locale, '/services')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#101827] text-sm sm:text-base font-semibold transition-all"
              >
                <span>{dict.hero.secondaryCta}</span>
              </Link>
            </div>

            {/* International Markets Strip */}
            <div className="pt-6 border-t border-slate-200/80 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {dict.hero.marketsLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {dict.hero.marketsList.map((country) => (
                  <span
                    key={country}
                    className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-medium text-slate-700"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Technological Software Architecture Visual */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#101827] border border-slate-800 p-6 sm:p-7 shadow-xl text-white space-y-6">
              {/* Top Window Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#60A5FA] flex items-center justify-center">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-200">
                    {dict.hero.visualHeader}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>{dict.hero.visualStatus}</span>
                </span>
              </div>

              {/* Technical Spec Cards */}
              <div className="grid grid-cols-3 gap-3">
                {dict.hero.visualMetrics.map((metric, idx) => {
                  const Icons = [Code2, Database, Globe2];
                  const Icon = Icons[idx % Icons.length];
                  return (
                    <div
                      key={metric.label}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1.5"
                    >
                      <Icon className="w-4 h-4 text-[#60A5FA]" />
                      <span className="text-[11px] text-slate-400 block">{metric.label}</span>
                      <span className="text-xs sm:text-sm font-bold text-white block">
                        {metric.value}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Modular System Layers */}
              <div className="space-y-3">
                {dict.hero.visualModules.map((mod, idx) => {
                  const Icon = moduleIcons[idx % moduleIcons.length];
                  return (
                    <div
                      key={mod.name}
                      className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 flex items-start gap-3.5 hover:border-[#2563EB]/50 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#2563EB]/15 text-[#60A5FA] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-white">{mod.name}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{mod.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
