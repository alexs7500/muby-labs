import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Layers, ArrowRight } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';

interface DemoShellProps {
  dict: Dictionary;
  projectTitle: string;
  badgeText: string;
  children: React.ReactNode;
}

export const DemoShell: React.FC<DemoShellProps> = ({
  dict,
  projectTitle,
  badgeText,
  children,
}) => {
  const locale = dict.locale;

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Demo Disclaimer & Navigation Bar */}
        <div className="rounded-2xl bg-[#101827] text-white p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={buildLocaleUrl(locale, '/portfolio')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{dict.demos.backToPortfolio}</span>
            </Link>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 text-blue-300 text-xs font-bold">
              <Layers className="w-3.5 h-3.5" />
              <span>{badgeText}</span>
            </span>
            <span className="text-xs text-slate-300">{dict.demos.bannerLabel}</span>
          </div>

          <Link
            href={`${buildLocaleUrl(locale, '/contact')}?service=${encodeURIComponent(
              projectTitle
            )}`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold transition-colors shrink-0"
          >
            <span>{dict.demos.requestSimilar}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {children}
      </div>
    </div>
  );
};
