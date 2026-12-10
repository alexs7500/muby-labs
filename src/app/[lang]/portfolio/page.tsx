import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/seo';
import { DemoMarqueeShowcase } from '@/components/agency/DemoMarqueeShowcase';
import { PortfolioGrid } from '@/components/agency/PortfolioGrid';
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
    '/portfolio',
    dict.meta.portfolioTitle,
    dict.meta.portfolioDescription
  );
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <DemoMarqueeShowcase dict={dict} />
      <PortfolioGrid dict={dict} />
      <ContactForm dict={dict} />
    </>
  );
}
