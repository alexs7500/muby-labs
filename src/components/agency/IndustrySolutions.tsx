import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Eye } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';
import { Reveal } from './MotionPrimitives';

interface IndustrySolutionsProps {
  dict: Dictionary;
}

export const IndustrySolutions: React.FC<IndustrySolutionsProps> = ({ dict }) => {
  const locale = dict.locale;

  return (
    <section id="solutions" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] block">
              {dict.industries.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101827] tracking-tight">
              {dict.industries.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {dict.industries.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dict.industries.items.map((ind, idx) => (
            <Reveal key={ind.id} delayMs={idx * 55}>
              <div className="group h-full rounded-2xl bg-white border border-slate-200 hover:border-[#2563EB]/45 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div>
                  <div className="relative aspect-[16/10] bg-[#101827] overflow-hidden">
                    <Image
                      src={ind.imageUrl}
                      alt={ind.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101827]/85 via-transparent to-transparent" />
                    <h3 className="absolute bottom-3 left-4 right-4 text-base font-bold text-white">
                      {ind.title}
                    </h3>
                  </div>

                  <div className="p-5 space-y-3.5">
                    <p className="text-xs text-slate-600 leading-relaxed">{ind.summary}</p>
                    <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                      {ind.examples.map((ex) => (
                        <li key={ex} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-5 pt-0 flex flex-col gap-2">
                  <Link
                    href={ind.demoHref}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#101827] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{dict.industries.viewDemoLabel}</span>
                  </Link>
                  <Link
                    href={`${buildLocaleUrl(locale, '/contact')}?service=${encodeURIComponent(
                      ind.title
                    )}`}
                    className="w-full inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 text-[#101827] text-xs font-semibold transition-colors"
                  >
                    <span>{dict.industries.requestSimilarLabel}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-500">{dict.industries.disclaimer}</p>
      </div>
    </section>
  );
};
