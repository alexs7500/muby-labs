'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Code2, Compass, Map, Palette, Rocket } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { Reveal } from './MotionPrimitives';

interface ProcessTimelineProps {
  dict: Dictionary;
}

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ dict }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [lineActive, setLineActive] = useState(false);
  const stageIcons = [Compass, Map, Palette, Code2, Rocket];

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => setLineActive(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLineActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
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
        </Reveal>

        <div className="relative">
          {/* Animated Scroll Progress Track */}
          <div className="hidden lg:block absolute top-8 left-8 right-8 h-0.5 bg-slate-200 overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-all duration-1000 ease-out ${
                lineActive ? 'w-full' : 'w-0'
              }`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {dict.process.stages.map((stage, idx) => {
              const Icon = stageIcons[idx % stageIcons.length];
              return (
                <Reveal key={stage.step} delayMs={idx * 90}>
                  <div className="group relative h-full bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs hover:border-[#2563EB]/50 hover:-translate-y-1 hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-5 relative z-10">
                      <div className="w-12 h-12 rounded-xl bg-[#101827] group-hover:bg-[#2563EB] text-white flex items-center justify-center shadow-xs transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-extrabold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-md">
                        {stage.step}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#101827] mb-2">{stage.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{stage.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
