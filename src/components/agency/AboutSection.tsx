import React from 'react';
import { BookOpen, Compass, Cpu, Eye, ShieldCheck } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { Reveal } from './MotionPrimitives';

interface AboutSectionProps {
  dict: Dictionary;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ dict }) => {
  return (
    <section id="about" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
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

            <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#101827]">
                <BookOpen className="w-4 h-4 text-[#2563EB]" />
                <span>{dict.about.storyTitle}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{dict.about.storyText}</p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            { icon: Compass, title: dict.about.missionTitle, text: dict.about.missionText },
            { icon: Eye, title: dict.about.visionTitle, text: dict.about.visionText },
            { icon: Cpu, title: dict.about.approachTitle, text: dict.about.approachText },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delayMs={idx * 80}>
                <div className="h-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-7 space-y-3 hover:border-[#2563EB]/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#101827]">{card.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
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
        </Reveal>
      </div>
    </section>
  );
};
