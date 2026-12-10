'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';

interface DemoMarqueeShowcaseProps {
  dict: Dictionary;
}

export const DemoMarqueeShowcase: React.FC<DemoMarqueeShowcaseProps> = ({ dict }) => {
  const { demosShowcase } = dict;
  const rowOneCards = demosShowcase.cards.slice(0, 4);
  const rowTwoCards = demosShowcase.cards.slice(4, 8);

  const renderCard = (
    card: (typeof demosShowcase.cards)[number],
    keyPrefix: string
  ) => {
    return (
      <Link
        key={`${keyPrefix}-${card.id}`}
        href={card.href}
        className="group shrink-0 w-[300px] sm:w-[360px] focus:outline-none"
      >
        {/* Browser Frame with Real Industry Photography */}
        <div className="relative aspect-[16/10] rounded-xl border border-white/15 overflow-hidden shadow-2xl transition-all duration-300 group-hover:scale-[1.03] group-hover:border-[#2563EB] bg-[#0B0F19]">
          {/* Background Photo */}
          <Image
            src={card.imageUrl}
            alt={card.industry}
            fill
            sizes="(max-width: 640px) 300px, 360px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Layout Variant 1: Bold Dark Full-Bleed (Fitness / CRM) */}
          {card.layoutVariant === 'hero-dark' && (
            <div className="relative z-10 h-full w-full bg-gradient-to-t from-black/85 via-black/55 to-black/70 p-4 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between text-[9px] font-bold tracking-wider uppercase opacity-90">
                <span>{card.brandMock}</span>
                <span className="px-2 py-0.5 rounded bg-lime-400 text-[#0B0F19] font-extrabold">
                  {card.cta}
                </span>
              </div>
              <div className="text-center space-y-1.5 my-auto px-2">
                <h3 className="text-xl sm:text-2xl font-black tracking-tight uppercase leading-none text-lime-300 drop-shadow">
                  {card.headline}
                </h3>
                <p className="text-[10px] text-slate-200 line-clamp-2 max-w-[240px] mx-auto">
                  {card.subline}
                </p>
              </div>
              <div className="flex justify-center">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-lime-400 text-[#0B0F19] text-[10px] font-extrabold">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          )}

          {/* Layout Variant 2: Split Editorial White Card over Photo (E-Commerce / Logistics) */}
          {card.layoutVariant === 'split-white' && (
            <div className="relative z-10 h-full w-full bg-black/20 flex flex-col justify-between">
              <div className="bg-white/95 backdrop-blur-xs px-3.5 py-1.5 flex items-center justify-between text-[9px] font-bold text-[#101827] border-b border-slate-200">
                <span className="tracking-widest uppercase">{card.brandMock}</span>
                <span className="text-[#2563EB]">{card.cta}</span>
              </div>
              <div className="p-3 sm:p-4 flex justify-end items-end h-full">
                <div className="w-[64%] rounded-lg bg-white/95 backdrop-blur-sm p-3 shadow-lg text-[#101827] space-y-1.5">
                  <h3 className="text-xs sm:text-sm font-extrabold leading-tight">
                    {card.headline}
                  </h3>
                  <p className="text-[9px] text-slate-600 line-clamp-2">{card.subline}</p>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#101827] text-white text-[9px] font-bold">
                    <span>{card.cta}</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Layout Variant 3: Executive Navy Overlay (Legal / Inventory) */}
          {card.layoutVariant === 'navy-overlay' && (
            <div className="relative z-10 h-full w-full bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/80 to-[#0F172A]/45 p-4 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between text-[9px] font-semibold text-slate-300 border-b border-white/10 pb-2">
                <span className="font-bold tracking-wider text-white">{card.brandMock}</span>
                <span className="px-2 py-0.5 rounded bg-amber-400 text-[#101827] font-bold">
                  {card.cta}
                </span>
              </div>
              <div className="max-w-[75%] space-y-1.5 my-auto">
                <h3 className="text-sm sm:text-base font-extrabold leading-snug text-white">
                  {card.headline}
                </h3>
                <p className="text-[10px] text-slate-300 line-clamp-2">{card.subline}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-amber-400 text-[#101827] text-[9px] font-extrabold">
                  {card.cta}
                </span>
                <span className="px-2.5 py-1 rounded border border-white/25 text-white text-[9px] font-semibold">
                  MUBY LABS
                </span>
              </div>
            </div>
          )}

          {/* Layout Variant 4: Medical Teal Left Gradient (Dental & Clinics) */}
          {card.layoutVariant === 'teal-left' && (
            <div className="relative z-10 h-full w-full flex flex-col justify-between">
              <div className="bg-white px-3.5 py-1.5 flex items-center justify-between text-[9px] font-bold text-[#0F2A24] border-b border-slate-200">
                <span>{card.brandMock}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-600 text-white">{card.cta}</span>
              </div>
              <div className="flex-1 bg-gradient-to-r from-[#062925]/95 via-[#062925]/75 to-transparent p-4 flex flex-col justify-between text-white">
                <div className="max-w-[72%] space-y-1.5 my-auto">
                  <h3 className="text-sm sm:text-base font-extrabold leading-tight">
                    {card.headline}
                  </h3>
                  <p className="text-[10px] text-emerald-100/85 line-clamp-2">{card.subline}</p>
                </div>
                <div className="w-[75%] rounded-md bg-white text-[#101827] px-2.5 py-1.5 flex items-center justify-between text-[9px] font-semibold shadow">
                  <span className="flex items-center gap-1 text-slate-500">
                    <Search className="w-2.5 h-2.5 text-emerald-600" />
                    <span>{card.industry}</span>
                  </span>
                  <span className="text-emerald-700 font-bold">{card.cta}</span>
                </div>
              </div>
            </div>
          )}

          {/* Layout Variant 5: Clean White Header + Bottom Property Photo Cards (Real Estate) */}
          {card.layoutVariant === 'card-light' && (
            <div className="relative z-10 h-full w-full flex flex-col justify-between">
              <div className="bg-white/95 backdrop-blur-xs p-3.5 text-center space-y-1.5 border-b border-slate-200">
                <div className="flex items-center justify-between text-[8px] font-bold text-slate-500 uppercase">
                  <span className="text-emerald-700">{card.brandMock}</span>
                  <span>{card.industry}</span>
                </div>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#101827] leading-tight">
                  {card.headline}
                </h3>
                <div className="max-w-[200px] mx-auto rounded-md bg-slate-100 border border-slate-200 px-2 py-1 flex items-center justify-between text-[8px] text-slate-500">
                  <span className="truncate">{card.subline}</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold shrink-0">
                    {card.cta}
                  </span>
                </div>
              </div>
              <div className="p-2.5 flex justify-between items-end bg-gradient-to-t from-black/75 to-transparent text-white text-[9px] font-semibold">
                <span>{card.brandMock}</span>
                <span className="px-2 py-0.5 rounded bg-white/20 backdrop-blur-xs">
                  MUBY LABS
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer Label Below Card ("DEMO · Industry") */}
        <div className="mt-2.5 flex items-center gap-2 px-1">
          <span className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 text-[9px] font-bold uppercase tracking-wider text-slate-300">
            {demosShowcase.badgeLabel}
          </span>
          <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
            {card.industry}
          </span>
        </div>
      </Link>
    );
  };

  return (
    <section className="relative bg-[#101827] bg-dark-perspective-grid text-white py-20 lg:py-24 overflow-hidden border-b border-slate-800">
      {/* Subtle Curved Perspective Arcs matching reference wireframe aesthetic */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 1440 700"
        fill="none"
        preserveAspectRatio="none"
      >
        <circle cx="420" cy="360" r="340" stroke="#2563EB" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="420" cy="360" r="520" stroke="#2563EB" strokeOpacity="0.25" strokeWidth="1" />
        <circle cx="1050" cy="340" r="420" stroke="#60A5FA" strokeOpacity="0.2" strokeWidth="1" />
      </svg>

      {/* Subtle Blue Radial Highlight */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[420px] rounded-full bg-[#2563EB]/15 blur-[130px]" />

      {/* Section Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span>{demosShowcase.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-white">
            {demosShowcase.titlePrefix}{' '}
            <span className="text-[#60A5FA]">{demosShowcase.titleHighlight}</span>
          </h2>
        </div>

        <Link
          href={buildLocaleUrl(dict.locale, '/portfolio')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors shrink-0"
        >
          <span>{demosShowcase.viewAllLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Tilted Dual-Row Infinite Moving Marquee */}
      <div className="relative marquee-track">
        {/* Left & Right Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#101827] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#101827] to-transparent z-20" />

        <div className="space-y-7 -rotate-2 scale-[1.03] py-3">
          {/* Row 1: Gliding Left */}
          <div className="flex w-max gap-5 sm:gap-6 animate-marquee-left">
            {['a', 'b', 'c', 'd'].map((suffix) =>
              rowOneCards.map((c) => renderCard(c, `r1-${suffix}`))
            )}
          </div>

          {/* Row 2: Gliding Right */}
          <div className="flex w-max gap-5 sm:gap-6 animate-marquee-right">
            {['a', 'b', 'c', 'd'].map((suffix) =>
              rowTwoCards.map((c) => renderCard(c, `r2-${suffix}`))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
