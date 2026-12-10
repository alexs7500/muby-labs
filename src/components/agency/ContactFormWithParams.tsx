'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { Dictionary } from '@/lib/i18n/types';
import { ContactForm } from '@/components/agency/ContactForm';

export const ContactFormWithParams: React.FC<{ dict: Dictionary }> = ({ dict }) => {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service') || undefined;
  return <ContactForm dict={dict} initialService={serviceParam} />;
};
