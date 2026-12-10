import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/seo';
import { DemoShell } from '@/components/demos/DemoShell';
import { InventorySystemDemo } from '@/components/demos/InventorySystemDemo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  const project = dict.portfolio.projects[1];
  return buildLocalizedMetadata(
    lang,
    '/demos/inventory-system',
    `${project.title} (${project.badge}) | MUBY LABS`,
    project.description
  );
}

export default async function InventoryDemoPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const project = dict.portfolio.projects[1];

  return (
    <DemoShell dict={dict} projectTitle={project.title} badgeText={project.badge}>
      <InventorySystemDemo locale={lang} />
    </DemoShell>
  );
}
