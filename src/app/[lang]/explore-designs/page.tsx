import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/seo';
import { ExploreDesignsGallery } from '@/components/agency/ExploreDesignsGallery';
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
    '/explore-designs',
    dict.meta.exploreDesignsTitle,
    dict.meta.exploreDesignsDescription
  );
}

export default async function ExploreDesignsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <ExploreDesignsGallery dict={dict} />
      <ContactForm dict={dict} />
    </>
  );
}
