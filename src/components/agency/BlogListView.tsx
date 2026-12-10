'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock, FileText } from 'lucide-react';
import { BlogArticle, Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';

interface BlogListViewProps {
  dict: Dictionary;
}

const CATEGORIES: BlogArticle['category'][] = [
  'Web Development',
  'Business Software',
  'Digital Transformation',
  'Business Automation',
  'Technology Trends',
];

export const BlogListView: React.FC<BlogListViewProps> = ({ dict }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const locale = dict.locale;

  const filteredArticles =
    selectedCategory === 'ALL'
      ? dict.blog.articles
      : dict.blog.articles.filter((a) => a.category === selectedCategory);

  return (
    <section className="py-16 lg:py-24 bg-[#F8FAFC] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] block">
              {dict.blog.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#101827] tracking-tight">
              {dict.blog.title}
            </h1>
            <p className="text-base text-slate-600">{dict.blog.subtitle}</p>
          </div>
          <p className="text-xs text-slate-600 bg-white border border-slate-200 px-4 py-3 rounded-xl max-w-sm">
            {dict.blog.exampleNotice}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-[#101827] text-white border-[#101827]'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
          >
            {dict.blog.allCategories}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
            {dict.blog.exampleNotice}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="rounded-2xl bg-white border border-slate-200 hover:border-[#2563EB]/40 p-7 flex flex-col justify-between gap-6 transition-all hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-xs font-semibold">
                      {article.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                      <FileText className="w-3 h-3" />
                      <span>{article.exampleBadge}</span>
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-[#101827] leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {article.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{article.publishedAt}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <Link
                    href={buildLocaleUrl(locale, `/blog/${article.slug}`)}
                    className="inline-flex items-center gap-1 font-bold text-[#2563EB] hover:underline"
                  >
                    <span>{dict.blog.readArticle}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
