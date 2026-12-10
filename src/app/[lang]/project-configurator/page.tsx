import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, isValidLocale } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/seo';
import { ProjectConfigurator } from '@/components/agency/ProjectConfigurator';
import { ProjectConfiguratorWithParams } from '@/components/agency/ProjectConfiguratorWithParams';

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
    '/project-configurator',
    dict.meta.configuratorTitle,
    dict.meta.configuratorDescription
  );
}

export default async function ProjectConfiguratorPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <Suspense fallback={<ProjectConfigurator dict={dict} />}>
      <ProjectConfiguratorWithParams dict={dict} />
    </Suspense>
  );
}
