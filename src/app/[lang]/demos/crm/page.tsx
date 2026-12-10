import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/seo';
import { DemoShell } from '@/components/demos/DemoShell';
import { CrmDemo } from '@/components/demos/CrmDemo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  const project = dict.portfolio.projects[3];
  return buildLocalizedMetadata(
    lang,
    '/demos/crm',
    `${project.title} (${project.badge}) | MUBY LABS`,
    project.description
  );
}

export default async function CrmDemoPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const project = dict.portfolio.projects[3];

  return (
    <DemoShell dict={dict} projectTitle={project.title} badgeText={project.badge}>
      <CrmDemo locale={lang} />
    </DemoShell>
  );
}
