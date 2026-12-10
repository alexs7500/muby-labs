import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, FileText } from 'lucide-react';
import { buildLocaleUrl, getDictionary, isValidLocale } from '@/lib/i18n';
import { SUPPORTED_LOCALES } from '@/lib/i18n/types';
import { buildBlogPostingJsonLd, buildLocalizedMetadata } from '@/lib/seo';
import { ContactForm } from '@/components/agency/ContactForm';

export function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const lang of SUPPORTED_LOCALES) {
    const dict = getDictionary(lang);
    for (const article of dict.blog.articles) {
      params.push({ lang, slug: article.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  const article = dict.blog.articles.find((a) => a.slug === slug);
  if (!article) return {};
  return buildLocalizedMetadata(
    lang,
    `/blog/${slug}`,
    article.seoTitle,
    article.metaDescription
  );
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const article = dict.blog.articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const jsonLd = buildBlogPostingJsonLd(lang, article);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            href={buildLocaleUrl(lang, '/blog')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{dict.blog.backToBlog}</span>
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-xs font-semibold">
                {article.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-slate-200 text-xs text-slate-600">
                <FileText className="w-3.5 h-3.5" />
                <span>{article.exampleBadge}</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101827] leading-tight">
              {article.title}
            </h1>

            <div className="flex items-center gap-5 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>
                  {dict.blog.publishedLabel}: {article.publishedAt}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{article.readTime}</span>
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-10 space-y-5 text-base text-slate-700 leading-relaxed shadow-2xs">
            <p className="font-semibold text-[#101827] text-lg">{article.description}</p>
            <hr className="border-slate-100" />
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
      <ContactForm dict={dict} />
    </>
  );
}
