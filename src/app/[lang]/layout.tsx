import React from 'react';
import { notFound } from 'next/navigation';
import { PUBLIC_CONFIG } from '@/lib/config';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { SUPPORTED_LOCALES } from '@/lib/i18n/types';
import { Header } from '@/components/agency/Header';
import { Footer } from '@/components/agency/Footer';
import { WhatsAppButton } from '@/components/agency/WhatsAppButton';
import { ScrollProgressBar } from '@/components/agency/MotionPrimitives';

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  return (
    <div lang={dict.htmlLang} className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#101827]">
      <ScrollProgressBar />
      <Header dict={dict} />
      <main className="flex-1">{children}</main>
      <Footer
        dict={dict}
        contactEmail={PUBLIC_CONFIG.contactEmail}
        whatsappNumber={PUBLIC_CONFIG.whatsappNumber}
        linkedinUrl={PUBLIC_CONFIG.linkedinUrl}
      />
      <WhatsAppButton dict={dict} whatsappNumber={PUBLIC_CONFIG.whatsappNumber} />
    </div>
  );
}
