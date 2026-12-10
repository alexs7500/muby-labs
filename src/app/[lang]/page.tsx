import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata, buildOrganizationJsonLd } from '@/lib/seo';
import { Hero } from '@/components/agency/Hero';
import { ServiceCards } from '@/components/agency/ServiceCards';
import { DemoMarqueeShowcase } from '@/components/agency/DemoMarqueeShowcase';
import { IndustrySolutions } from '@/components/agency/IndustrySolutions';
import { PortfolioGrid } from '@/components/agency/PortfolioGrid';
import { ProcessTimeline } from '@/components/agency/ProcessTimeline';
import { TechnologyStack } from '@/components/agency/TechnologyStack';
import { AboutSection } from '@/components/agency/AboutSection';
import { FAQAccordion } from '@/components/agency/FAQAccordion';
import { ContactForm } from '@/components/agency/ContactForm';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  return buildLocalizedMetadata(lang, '', dict.meta.homeTitle, dict.meta.homeDescription);
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const jsonLd = buildOrganizationJsonLd(lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero dict={dict} />
      <ServiceCards dict={dict} />
      <DemoMarqueeShowcase dict={dict} />
      <IndustrySolutions dict={dict} />
      <PortfolioGrid dict={dict} />
      <ProcessTimeline dict={dict} />
      <TechnologyStack dict={dict} />
      <AboutSection dict={dict} />
      <FAQAccordion dict={dict} />
      <ContactForm dict={dict} />
    </>
  );
}
