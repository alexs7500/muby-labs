'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Database,
  Globe2,
  Layers,
  ShieldCheck,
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
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          setScrollY(Math.min(180, window.scrollY));
          rafId = null;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center bg-[#101827] bg-dark-perspective-grid text-white overflow-hidden pt-20 pb-16">
      {/* Subtle Geometric Particles & Blue Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[640px] h-[640px] rounded-full bg-[#2563EB]/20 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-[#2563EB]/12 blur-[140px]"
      />

      <svg
        aria-hidden="true"
        style={{ transform: `translateY(${scrollY * 0.08}px)` }}
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25 transition-transform duration-150"
        viewBox="0 0 1440 800"
        fill="none"
      >
        <circle cx="180" cy="180" r="3" fill="#60A5FA" />
        <circle cx="1220" cy="140" r="4" fill="#2563EB" />
        <circle cx="960" cy="680" r="3" fill="#60A5FA" />
        <circle cx="340" cy="620" r="2.5" fill="#94A3B8" />
        <circle cx="1140" cy="420" r="240" stroke="#2563EB" strokeOpacity="0.28" strokeWidth="1" />
        <circle cx="1140" cy="420" r="380" stroke="#60A5FA" strokeOpacity="0.14" strokeWidth="1" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Staggered Copy & Luminous CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs font-semibold text-blue-300 backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
              <span>{dict.hero.eyebrow}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08]">
              <span className="block text-white">{dict.hero.titleLine1}</span>
              <span className="block mt-1 bg-gradient-to-r from-[#60A5FA] via-white to-[#2563EB] bg-clip-text text-transparent animate-gradient-x">
                {dict.hero.titleLine2}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {dict.hero.description}
            </p>

            {/* Primary & Secondary Luminous Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href={buildLocaleUrl(locale, '/contact')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-sm sm:text-base font-semibold shadow-[0_0_28px_rgba(37,99,235,0.4)] hover:shadow-[0_0_38px_rgba(37,99,235,0.65)] transition-all hover:-translate-y-0.5"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={buildLocaleUrl(locale, '/portfolio')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-sm sm:text-base font-semibold transition-all hover:-translate-y-0.5"
              >
                <span>{dict.hero.secondaryCta}</span>
              </Link>
            </div>

            {/* International Markets Strip */}
            <div className="pt-6 border-t border-white/10 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {dict.hero.marketsLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {dict.hero.marketsList.map((country) => (
                  <span
                    key={country}
                    className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-medium text-slate-300"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Floating Parallax Tech Architecture Showcase */}
          <div
            className="lg:col-span-6 relative"
            style={{ transform: `translateY(${-scrollY * 0.05}px)` }}
          >
            {/* Floating Pill Top Right */}
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#162033] border border-blue-500/30 text-xs font-semibold text-blue-300 shadow-xl mb-3 animate-float-delayed">
              <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
              <span>RLS + HTTPS Security</span>
            </div>

            <div className="rounded-2xl bg-[#151F32]/90 backdrop-blur-md border border-white/12 p-6 sm:p-7 shadow-2xl space-y-6 animate-float-slow">
              {/* Top Window Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#2563EB]/25 border border-[#2563EB]/40 text-[#60A5FA] flex items-center justify-center">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-200">
                    {dict.hero.visualHeader}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold">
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
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1.5 hover:border-[#2563EB]/50 transition-colors"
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
                      className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 flex items-start gap-3.5 hover:border-[#2563EB]/50 hover:bg-white/[0.06] transition-all"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#2563EB]/20 text-[#60A5FA] flex items-center justify-center shrink-0">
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
