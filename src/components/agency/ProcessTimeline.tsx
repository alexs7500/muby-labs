import React from 'react';
import { Dictionary } from '@/lib/i18n/types';

interface ProcessTimelineProps {
  dict: Dictionary;
}

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ dict }) => {
  return (
    <section id="process" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] block">
            {dict.process.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101827] tracking-tight">
            {dict.process.title}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {dict.process.subtitle}
          </p>
        </div>

        {/* Modern 5-stage horizontal timeline on desktop, vertical on mobile */}
        <div className="relative">
          <div className="hidden lg:block absolute top-7 left-6 right-6 h-0.5 bg-slate-200" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {dict.process.stages.map((stage) => (
              <div
                key={stage.step}
                className="relative bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs hover:border-[#2563EB]/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[#101827] text-white font-mono text-sm font-bold flex items-center justify-center mb-5 shadow-xs relative z-10">
                  {stage.step}
                </div>
                <h3 className="text-base font-bold text-[#101827] mb-2">{stage.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
