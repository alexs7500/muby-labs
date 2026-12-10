import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/seo';
import { ContactForm } from '@/components/agency/ContactForm';
import { ContactFormWithParams } from '@/components/agency/ContactFormWithParams';
import { FAQAccordion } from '@/components/agency/FAQAccordion';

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
    '/contact',
    dict.meta.contactTitle,
    dict.meta.contactDescription
  );
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Suspense fallback={<ContactForm dict={dict} />}>
        <ContactFormWithParams dict={dict} />
      </Suspense>
      <FAQAccordion dict={dict} />
    </>
  );
}
