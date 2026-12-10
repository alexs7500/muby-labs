'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { Dictionary } from '@/lib/i18n/types';
import { ProjectConfigurator } from './ProjectConfigurator';

export const ProjectConfiguratorWithParams: React.FC<{ dict: Dictionary }> = ({ dict }) => {
  const searchParams = useSearchParams();
  const refSlug = searchParams.get('reference') || undefined;
  const serviceCat = searchParams.get('service') || undefined;

  return (
    <ProjectConfigurator
      dict={dict}
      initialReferenceSlug={refSlug}
      initialCategory={serviceCat}
    />
  );
};
