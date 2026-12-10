import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  return buildLocalizedMetadata(lang, '/cookies', dict.meta.cookiesTitle, dict.legal.cookiesIntro);
}

export default async function CookiesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <section className="py-16 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101827]">
          {dict.legal.cookiesTitle}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">{dict.legal.cookiesIntro}</p>
        <div className="space-y-6">
          {dict.legal.cookiesSections.map((sec) => (
            <div key={sec.heading} className="rounded-2xl bg-white border border-slate-200 p-6 space-y-2">
              <h2 className="text-lg font-bold text-[#101827]">{sec.heading}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
