import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/seo';
import { AboutSection } from '@/components/agency/AboutSection';
import { TechnologyStack } from '@/components/agency/TechnologyStack';
import { ProcessTimeline } from '@/components/agency/ProcessTimeline';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  return buildLocalizedMetadata(
    lang,
    '/about',
    dict.meta.aboutTitle,
    dict.meta.aboutDescription
  );
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <AboutSection dict={dict} />
      <ProcessTimeline dict={dict} />
      <TechnologyStack dict={dict} />
    </>
  );
}
