import React from 'react';
import Link from 'next/link';
import { Globe, Cpu, Workflow, CheckCircle2, ArrowRight } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';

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
        {/* Section Header */}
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

        {/* 3 Service Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {dict.services.categories.map((service) => {
            const Icon = iconMap[service.id];
            return (
              <div
                key={service.id}
                className="group rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#2563EB]/50 p-7 flex flex-col justify-between transition-all duration-200 hover:shadow-lg"
              >
                <div className="space-y-5">
                  {/* Visual Header */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#101827] text-white flex items-center justify-center group-hover:bg-[#2563EB] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-600">
                      {service.tagline}
                    </span>
                  </div>

                  {/* Clean Architectural Visual Illustration */}
                  <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-slate-300" />
                      <span className="w-2 h-2 rounded-full bg-slate-300" />
                      <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                    </div>
                    <div className="h-2 flex-1 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full w-2/3 rounded-full bg-[#2563EB]/25" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-[#101827]">{service.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-2.5 pt-2 border-t border-slate-200/80">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quote CTA */}
                <div className="pt-7">
                  <Link
                    href={`${buildLocaleUrl(locale, '/contact')}?service=${encodeURIComponent(
                      service.serviceOptionValue
                    )}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#101827] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
