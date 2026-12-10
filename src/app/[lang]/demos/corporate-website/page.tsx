import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/seo';
import { DemoShell } from '@/components/demos/DemoShell';
import { CorporateWebsiteDemo } from '@/components/demos/CorporateWebsiteDemo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  const project = dict.portfolio.projects[4];
  return buildLocalizedMetadata(
    lang,
    '/demos/corporate-website',
    `${project.title} (${project.badge}) | MUBY LABS`,
    project.description
  );
}

export default async function CorporateWebsiteDemoPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const project = dict.portfolio.projects[4];

  return (
    <DemoShell dict={dict} projectTitle={project.title} badgeText={project.badge}>
      <CorporateWebsiteDemo locale={lang} />
    </DemoShell>
  );
}
