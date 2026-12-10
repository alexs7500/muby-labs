'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';
import { Reveal } from './MotionPrimitives';

interface PricingCardsProps {
  dict: Dictionary;
}

type PublicSettingsMap = Record<string, { en?: string; es?: string }>;

export const PricingCards: React.FC<PricingCardsProps> = ({ dict }) => {
  const locale = dict.locale;
  const [settings, setSettings] = useState<PublicSettingsMap>({});

  useEffect(() => {
    let active = true;
    fetch('/api/public-settings', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.settings) {
          setSettings(data.settings as PublicSettingsMap);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  const resolveSetting = (key: string, fallback: string) => {
    const entry = settings[key];
    if (!entry) return fallback;
    return (locale === 'es' ? entry.es || entry.en : entry.en || entry.es) || fallback;
  };

  return (
    <section id="pricing" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] block">
              {dict.pricing.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101827] tracking-tight">
              {dict.pricing.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {dict.pricing.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {dict.pricing.plans.map((plan, idx) => {
            const priceLabel = resolveSetting(plan.priceKey, plan.defaultPriceLabel);
            const timelineLabel = resolveSetting(plan.timelineKey, plan.defaultTimelineLabel);

            return (
              <Reveal key={plan.id} delayMs={idx * 70}>
                <div
                  className={`h-full rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                    plan.highlighted
                      ? 'bg-[#101827] text-white border-2 border-[#2563EB] shadow-xl'
                      : 'bg-[#F8FAFC] text-[#101827] border border-slate-200 hover:border-[#2563EB]/45 hover:shadow-lg'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                          plan.highlighted ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                        }`}
                      >
                        {plan.code}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-extrabold">{plan.name}</h3>
                      <p
                        className={`text-xs mt-1 leading-relaxed ${
                          plan.highlighted ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {plan.subtitle}
                      </p>
                    </div>

                    <div
                      className={`py-4 border-y ${
                        plan.highlighted ? 'border-white/10' : 'border-slate-200/80'
                      }`}
                    >
                      <span className="text-xl sm:text-2xl font-extrabold block">
                        {priceLabel}
                      </span>
                      <span
                        className={`mt-1.5 inline-flex items-center gap-1.5 text-xs ${
                          plan.highlighted ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>
                          {dict.pricing.timelinePrefix} {timelineLabel}
                        </span>
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2 text-xs sm:text-sm ${
                            plan.highlighted ? 'text-slate-200' : 'text-slate-700'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              plan.highlighted ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6">
                    <Link
                      href={`${buildLocaleUrl(locale, '/contact')}?service=${encodeURIComponent(
                        plan.serviceOptionValue
                      )}`}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        plan.highlighted
                          ? 'bg-[#2563EB] hover:bg-blue-600 text-white shadow-[0_0_24px_rgba(37,99,235,0.4)]'
                          : 'bg-[#101827] hover:bg-[#2563EB] text-white'
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-slate-500">{dict.pricing.disclaimer}</p>
      </div>
    </section>
  );
};
