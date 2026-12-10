import React from 'react';
import { Code2, Server, Database, Cloud } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { Reveal } from './MotionPrimitives';

interface TechnologyStackProps {
  dict: Dictionary;
}

const TECH_LOGOS = [
  { name: 'Next.js', mark: 'N' },
  { name: 'React', mark: '⚛' },
  { name: 'TypeScript', mark: 'TS' },
  { name: 'Node.js', mark: 'JS' },
  { name: 'Supabase', mark: 'SB' },
  { name: 'PostgreSQL', mark: 'PG' },
  { name: 'MySQL', mark: 'SQL' },
  { name: 'Tailwind CSS', mark: 'TW' },
  { name: 'Vercel', mark: '▲' },
  { name: 'GitHub', mark: 'GH' },
];

export const TechnologyStack: React.FC<TechnologyStackProps> = ({ dict }) => {
  const icons = [Code2, Server, Database, Cloud];

  return (
    <section id="technologies" className="py-20 lg:py-24 bg-[#101827] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#60A5FA] block">
              {dict.tech.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {dict.tech.title}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              {dict.tech.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Logo Gallery Strip with Smooth Hover Effects */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
          {TECH_LOGOS.map((item, idx) => (
            <Reveal key={item.name} delayMs={idx * 40}>
              <div className="group rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#2563EB]/60 hover:bg-white/[0.08] px-4 py-3.5 flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5">
                <span className="w-8 h-8 rounded-lg bg-[#2563EB]/20 border border-[#2563EB]/30 text-[#60A5FA] font-mono text-xs font-extrabold flex items-center justify-center group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                  {item.mark}
                </span>
                <span className="text-sm font-semibold text-white">{item.name}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Architectural Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dict.tech.groups.map((group, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <Reveal key={group.category} delayMs={idx * 70}>
                <div className="h-full rounded-2xl bg-white/[0.03] border border-white/10 p-6 space-y-5">
                  <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                    <div className="w-9 h-9 rounded-lg bg-[#2563EB]/20 text-[#60A5FA] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                      {group.category}
                    </h3>
                  </div>

                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5"
                      >
                        <span className="text-sm font-bold text-white block">{item.name}</span>
                        <span className="text-xs text-slate-400 block mt-0.5">{item.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="text-xs text-slate-400">{dict.tech.disclaimer}</p>
      </div>
    </section>
  );
};
