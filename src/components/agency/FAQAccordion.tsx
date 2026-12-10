'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';

interface FAQAccordionProps {
  dict: Dictionary;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ dict }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] block">
            {dict.faq.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101827] tracking-tight">
            {dict.faq.title}
          </h2>
          <p className="text-base text-slate-600">{dict.faq.subtitle}</p>
        </div>

        <div className="space-y-3">
          {dict.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#101827]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#2563EB]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
