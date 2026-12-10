import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/seo';
import { IndustrySolutions } from '@/components/agency/IndustrySolutions';
import { TechnologyStack } from '@/components/agency/TechnologyStack';
import { ContactForm } from '@/components/agency/ContactForm';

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
    '/solutions',
    dict.meta.solutionsTitle,
    dict.meta.solutionsDescription
  );
}

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <IndustrySolutions dict={dict} />
      <TechnologyStack dict={dict} />
      <ContactForm dict={dict} />
    </>
  );
}
