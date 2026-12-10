'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';

interface DemoMarqueeShowcaseProps {
  dict: Dictionary;
}

const THEME_STYLES = {
  dark: {
    surface: 'bg-[#0B0F19] text-white border-slate-700/80',
    eyebrow: 'bg-lime-400/15 text-lime-300',
    cta: 'bg-lime-400 text-[#0B0F19]',
    sub: 'text-slate-300',
  },
  emerald: {
    surface: 'bg-gradient-to-br from-[#0F2A24] to-[#0A1916] text-white border-emerald-800/70',
    eyebrow: 'bg-emerald-400/20 text-emerald-300',
    cta: 'bg-emerald-400 text-[#0A1916]',
    sub: 'text-emerald-100/80',
  },
  amber: {
    surface: 'bg-gradient-to-br from-[#FEF9C3] to-[#FDE68A] text-[#101827] border-amber-200',
    eyebrow: 'bg-[#101827]/10 text-[#101827]',
    cta: 'bg-[#101827] text-white',
    sub: 'text-slate-700',
  },
  blue: {
    surface: 'bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] text-white border-blue-700/60',
    eyebrow: 'bg-blue-400/20 text-blue-200',
    cta: 'bg-[#2563EB] text-white',
    sub: 'text-blue-100/80',
  },
  light: {
    surface: 'bg-white text-[#101827] border-slate-200',
    eyebrow: 'bg-blue-50 text-[#2563EB]',
    cta: 'bg-[#101827] text-white',
    sub: 'text-slate-600',
  },
  slate: {
    surface: 'bg-gradient-to-br from-[#18181B] to-[#27272A] text-white border-zinc-700',
    eyebrow: 'bg-amber-400/20 text-amber-300',
    cta: 'bg-amber-400 text-[#18181B]',
    sub: 'text-zinc-300',
  },
} as const;

export const DemoMarqueeShowcase: React.FC<DemoMarqueeShowcaseProps> = ({ dict }) => {
  const { demosShowcase } = dict;
  const rowOneCards = demosShowcase.cards.slice(0, 4);
  const rowTwoCards = demosShowcase.cards.slice(4, 8);

  const renderCard = (
    card: (typeof demosShowcase.cards)[number],
    keyPrefix: string
  ) => {
    const style = THEME_STYLES[card.theme];

    return (
      <Link
        key={`${keyPrefix}-${card.id}`}
        href={card.href}
        className="group shrink-0 w-[290px] sm:w-[340px] focus:outline-none"
      >
        {/* Browser Mockup Frame */}
        <div
          className={`aspect-[16/10] rounded-xl border overflow-hidden shadow-2xl transition-all duration-300 group-hover:scale-[1.03] group-hover:border-[#2563EB] flex flex-col justify-between p-4 sm:p-5 ${style.surface}`}
        >
          {/* Mini Chrome Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-current opacity-30" />
              <span className="w-2 h-2 rounded-full bg-current opacity-30" />
              <span className="w-2 h-2 rounded-full bg-current opacity-30" />
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${style.eyebrow}`}
            >
              {card.industry}
            </span>
          </div>

          {/* Mini Hero Content inside Frame */}
          <div className="space-y-1.5 my-auto pt-2">
            <h3 className="text-sm sm:text-base font-extrabold leading-tight line-clamp-2">
              {card.headline}
            </h3>
            <p className={`text-[11px] leading-snug line-clamp-2 ${style.sub}`}>
              {card.subline}
            </p>
          </div>

          {/* Mini Action Pill */}
          <div className="flex items-center justify-between pt-2">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold ${style.cta}`}
            >
              <span>{card.cta}</span>
              <ArrowRight className="w-3 h-3" />
            </span>
            <span className="text-[10px] font-mono opacity-45">MUBY LABS</span>
          </div>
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
