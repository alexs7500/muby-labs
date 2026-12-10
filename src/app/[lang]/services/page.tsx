import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata, buildServiceJsonLd } from '@/lib/seo';
import { ServiceCards } from '@/components/agency/ServiceCards';
import { PricingCards } from '@/components/agency/PricingCards';
import { ProcessTimeline } from '@/components/agency/ProcessTimeline';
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
    '/services',
    dict.meta.servicesTitle,
    dict.meta.servicesDescription
  );
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const jsonLd = buildServiceJsonLd(lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceCards dict={dict} />
      <PricingCards dict={dict} />
      <ProcessTimeline dict={dict} />
      <ContactForm dict={dict} />
    </>
  );
}
