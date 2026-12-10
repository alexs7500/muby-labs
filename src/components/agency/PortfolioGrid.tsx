import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Eye, Layers } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';

interface PortfolioGridProps {
  dict: Dictionary;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ dict }) => {
  const locale = dict.locale;

  return (
    <section id="portfolio" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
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
          <p className="text-xs text-slate-500 bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 rounded-xl max-w-sm">
            {dict.portfolio.notice}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {dict.portfolio.projects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#2563EB]/50 p-7 flex flex-col justify-between transition-all hover:shadow-lg space-y-6"
            >
              <div className="space-y-4">
                {/* Project Header Badges */}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-bold text-slate-500">
                    {project.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-bold">
                    <Layers className="w-3.5 h-3.5" />
                    <span>{project.badge}</span>
                  </span>
                </div>

                <div>
                  <span className="text-xs font-semibold text-slate-500 block">
                    {project.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#101827] mt-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Highlights */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-2.5">
                <Link
                  href={project.demoHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  <span>{dict.portfolio.exploreDemoLabel}</span>
                </Link>

                <Link
                  href={project.demoHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#101827] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>{dict.portfolio.viewProjectLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500" />
                </Link>

                <Link
                  href={`${buildLocaleUrl(locale, '/contact')}?service=${encodeURIComponent(
                    project.title
                  )}`}
                  className="text-xs sm:text-sm font-semibold text-[#2563EB] hover:underline ml-auto"
                >
                  {dict.portfolio.requestSimilarLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
