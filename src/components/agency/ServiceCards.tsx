import React from 'react';
import Link from 'next/link';
import { Globe, Cpu, Workflow, CheckCircle2, ArrowRight } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';
import { Reveal } from './MotionPrimitives';

interface ServiceCardsProps {
  dict: Dictionary;
}

export const ServiceCards: React.FC<ServiceCardsProps> = ({ dict }) => {
  const locale = dict.locale;
  const iconMap = {
    web: Globe,
    software: Cpu,
    automation: Workflow,
  };

  return (
    <section id="services" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] block">
              {dict.services.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101827] tracking-tight">
              {dict.services.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {dict.services.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {dict.services.categories.map((service, idx) => {
            const Icon = iconMap[service.id];
            return (
              <Reveal key={service.id} delayMs={idx * 90}>
                <div className="group relative h-full rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#2563EB]/60 p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden">
                  {/* Top Gradient Accent Bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#101827] via-[#2563EB] to-[#60A5FA] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#101827] text-white flex items-center justify-center group-hover:bg-[#2563EB] group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-600">
                        {service.tagline}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-[#101827] group-hover:text-[#2563EB] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-3 border-t border-slate-200/80">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-7">
                    <Link
                      href={`${buildLocaleUrl(locale, '/contact')}?service=${encodeURIComponent(
                        service.serviceOptionValue
                      )}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#101827] group-hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
