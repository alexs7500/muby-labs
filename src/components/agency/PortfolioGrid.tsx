'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Eye, Layers } from 'lucide-react';
import { Dictionary, PortfolioFilterKey } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';
import { Reveal } from './MotionPrimitives';

interface PortfolioGridProps {
  dict: Dictionary;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ dict }) => {
  const locale = dict.locale;
  const [activeFilter, setActiveFilter] = useState<PortfolioFilterKey>('all');

  const visibleProjects =
    activeFilter === 'all'
      ? dict.portfolio.projects
      : dict.portfolio.projects.filter((p) => p.filterCategory === activeFilter);

  return (
    <section id="portfolio" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] block">
                {dict.portfolio.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101827] tracking-tight">
                {dict.portfolio.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {dict.portfolio.subtitle}
              </p>
            </div>
            <p className="text-xs text-slate-600 bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 rounded-xl max-w-sm">
              {dict.portfolio.notice}
            </p>
          </div>
        </Reveal>

        {/* Interactive Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {dict.portfolio.filters.map((filter) => {
            const active = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#101827] text-white border-[#101827] shadow-xs'
                    : 'bg-[#F8FAFC] text-slate-600 border-slate-200 hover:border-[#2563EB]/40 hover:text-[#101827]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 70}>
              <article className="group h-full rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#2563EB]/50 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <div>
                  {/* Presentation Image with Zoom + Hover Info Overlay */}
                  <div className="relative aspect-[16/10] bg-[#101827] overflow-hidden">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101827]/90 via-[#101827]/30 to-black/25" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-xs text-white font-mono text-[11px] font-bold">
                        {project.code}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2563EB] text-white text-[10px] font-bold uppercase tracking-wider shadow-xs">
                        <Layers className="w-3 h-3" />
                        <span>{project.badge}</span>
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                      <span className="px-2.5 py-1 rounded-md bg-white/95 text-[#101827] text-[11px] font-bold">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#101827] group-hover:text-[#2563EB] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-2 border-t border-slate-200/80">
                      {project.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-medium text-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-slate-200/80 flex items-center gap-2">
                    <Link
                      href={project.demoHref}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{dict.portfolio.exploreDemoLabel}</span>
                    </Link>

                    <Link
                      href={`${buildLocaleUrl(locale, '/contact')}?service=${encodeURIComponent(
                        project.title
                      )}`}
                      className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-[#101827] text-xs font-semibold transition-colors"
                    >
                      <span>{dict.portfolio.viewProjectLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
