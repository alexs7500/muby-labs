import React from 'react';
import { Compass, Eye, ShieldCheck, Cpu } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';

interface AboutSectionProps {
  dict: Dictionary;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ dict }) => {
  return (
    <section id="about" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] block">
            {dict.about.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101827] tracking-tight">
            {dict.about.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {dict.about.description}
          </p>
        </div>

        {/* Mission, Vision, Approach */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#101827]">{dict.about.missionTitle}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{dict.about.missionText}</p>
          </div>

          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#101827]">{dict.about.visionTitle}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{dict.about.visionText}</p>
          </div>

          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#101827]">{dict.about.approachTitle}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{dict.about.approachText}</p>
          </div>
        </div>

        {/* Values */}
        <div className="rounded-2xl bg-[#101827] text-white p-7 sm:p-9 space-y-6">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#2563EB]" />
            <h3 className="text-lg font-bold">{dict.about.valuesTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dict.about.values.map((val) => (
              <div key={val.title} className="space-y-1.5 border-l-2 border-[#2563EB] pl-4">
                <h4 className="text-sm font-bold text-white">{val.title}</h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
