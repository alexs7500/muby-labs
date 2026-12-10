import React from 'react';
import {
  Stethoscope,
  ShoppingBag,
  UtensilsCrossed,
  Boxes,
  Briefcase,
  Truck,
  Check
} from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';

interface IndustrySolutionsProps {
  dict: Dictionary;
}

export const IndustrySolutions: React.FC<IndustrySolutionsProps> = ({ dict }) => {
  const icons: Record<string, React.ComponentType<{ className?: string }>> = {
    healthcare: Stethoscope,
    retail: ShoppingBag,
    restaurants: UtensilsCrossed,
    distribution: Boxes,
    professional: Briefcase,
    logistics: Truck,
  };

  return (
    <section id="solutions" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dict.industries.items.map((ind) => {
            const Icon = icons[ind.id] || Briefcase;
            return (
              <div
                key={ind.id}
                className="rounded-2xl bg-white border border-slate-200 p-6 hover:border-[#2563EB]/40 hover:shadow-md transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#101827]">{ind.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{ind.summary}</p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-slate-100">
                  {ind.examples.map((ex) => (
                    <li key={ex} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-slate-500">{dict.industries.disclaimer}</p>
      </div>
    </section>
  );
};
