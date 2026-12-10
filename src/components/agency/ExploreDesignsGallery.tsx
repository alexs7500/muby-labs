'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe2,
  Search,
  Sparkles
} from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';
import {
  DESIGN_REFERENCE_CATEGORIES,
  DesignReference,
  DesignReferenceCategory,
  VERIFIED_DESIGN_REFERENCES,
} from '@/lib/designReferences';
import { Reveal } from './MotionPrimitives';

interface ExploreDesignsGalleryProps {
  dict: Dictionary;
  limitPreview?: number;
}

export const ExploreDesignsGallery: React.FC<ExploreDesignsGalleryProps> = ({
  dict,
  limitPreview,
}) => {
  const locale = dict.locale;
  const isEs = locale === 'es';
  const [references, setReferences] = useState<DesignReference[]>(VERIFIED_DESIGN_REFERENCES);
  const [activeCategory, setActiveCategory] = useState<'ALL' | DesignReferenceCategory>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/design-references', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.references) && data.references.length > 0) {
          setReferences(data.references as DesignReference[]);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const filtered = references.filter((ref) => {
    const matchesCategory = activeCategory === 'ALL' || ref.category === activeCategory;
    const q = searchTerm.trim().toLowerCase();
    if (!q) return matchesCategory;
    const country = (isEs ? ref.country_es : ref.country_en).toLowerCase();
    const desc = (isEs ? ref.description_es : ref.description_en).toLowerCase();
    const feats = (isEs ? ref.design_features_es : ref.design_features_en).join(' ').toLowerCase();
    return (
      matchesCategory &&
      (ref.name.toLowerCase().includes(q) ||
        country.includes(q) ||
        ref.category.toLowerCase().includes(q) ||
        desc.includes(q) ||
        feats.includes(q))
    );
  });

  const visibleReferences = limitPreview ? filtered.slice(0, limitPreview) : filtered;

  return (
    <section
      id="explore-designs"
      className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{dict.exploreDesigns.eyebrow}</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101827] tracking-tight">
                {dict.exploreDesigns.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {dict.exploreDesigns.subtitle}
              </p>
            </div>

            {limitPreview && (
              <Link
                href={buildLocaleUrl(locale, '/explore-designs')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB] text-sm font-semibold text-[#101827] transition-colors shrink-0"
              >
                <span>{dict.exploreDesigns.viewFullGalleryLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#2563EB]" />
              </Link>
            )}
          </div>
        </Reveal>

        {/* Search & 10-Category Filter Controls */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 max-w-md px-4 py-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs focus-within:border-[#2563EB]">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={dict.exploreDesigns.searchPlaceholder}
              className="w-full bg-transparent text-sm text-[#101827] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('ALL')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                activeCategory === 'ALL'
                  ? 'bg-[#101827] text-white border-[#101827]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-[#2563EB]/40 hover:text-[#101827]'
              }`}
            >
              {dict.exploreDesigns.allCategories}
            </button>
            {DESIGN_REFERENCE_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  activeCategory === cat.key
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#2563EB]/40 hover:text-[#101827]'
                }`}
              >
                {isEs ? cat.labelEs : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* References Grid */}
        {visibleReferences.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
            {dict.exploreDesigns.subtitle}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleReferences.map((ref, idx) => {
              const catInfo = DESIGN_REFERENCE_CATEGORIES.find((c) => c.key === ref.category);
              const categoryLabel = catInfo
                ? isEs
                  ? catInfo.labelEs
                  : catInfo.labelEn
                : ref.category;
              const countryLabel = isEs ? ref.country_es : ref.country_en;
              const desc = isEs ? ref.description_es : ref.description_en;
              const features = isEs ? ref.design_features_es : ref.design_features_en;

              return (
                <Reveal key={ref.id} delayMs={idx * 50}>
                  <article className="group h-full rounded-2xl bg-white border border-slate-200 hover:border-[#2563EB]/50 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div>
                      {/* Preview Image */}
                      <div className="relative aspect-[16/10] bg-[#101827] overflow-hidden">
                        <Image
                          src={ref.preview_image}
                          alt={`${ref.name} — ${categoryLabel}`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#101827]/90 via-[#101827]/25 to-black/25" />

                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-[#2563EB] text-white text-[10px] font-bold uppercase tracking-wider">
                            {categoryLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-xs text-white text-[10px] font-semibold">
                            <Globe2 className="w-3 h-3 text-[#60A5FA]" />
                            <span>{countryLabel}</span>
                          </span>
                        </div>

                        <div className="absolute bottom-3 left-3 right-3">
                          <h3 className="text-lg font-extrabold text-white leading-tight">
                            {ref.name}
                          </h3>
                          <span className="text-[11px] font-mono text-slate-300 truncate block">
                            {ref.original_url}
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6 space-y-4">
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {desc}
                        </p>

                        <div className="space-y-2 pt-3 border-t border-slate-100">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                            {dict.exploreDesigns.designFeaturesLabel}
                          </span>
                          <ul className="space-y-1.5">
                            {features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2 text-xs text-slate-700">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Buttons: Visit Site + Want Similar */}
                    <div className="p-6 pt-0">
                      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
                        <a
                          href={ref.original_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 text-[#101827] text-xs font-semibold transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                          <span>{dict.exploreDesigns.visitSiteLabel}</span>
                        </a>

                        <Link
                          href={`${buildLocaleUrl(
                            locale,
                            '/project-configurator'
                          )}?service=${encodeURIComponent(ref.category)}&reference=${encodeURIComponent(
                            ref.slug
                          )}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
                        >
                          <span>{dict.exploreDesigns.wantSimilarLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        <p className="text-xs text-slate-500">{dict.exploreDesigns.disclaimer}</p>
      </div>
    </section>
  );
};
