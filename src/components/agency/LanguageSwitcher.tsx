'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';
import { Locale } from '@/lib/i18n/types';
import { switchLocalePath } from '@/lib/i18n';

interface LanguageSwitcherProps {
  currentLocale: Locale;
  variant?: 'light' | 'dark';
  label?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  currentLocale,
  variant = 'light',
  label,
}) => {
  const pathname = usePathname() || `/${currentLocale}`;
  const isDark = variant === 'dark';

  const enHref = switchLocalePath(pathname, 'en');
  const esHref = switchLocalePath(pathname, 'es');

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-lg p-1 border text-xs font-semibold ${
        isDark
          ? 'bg-white/5 border-white/15 text-slate-300'
          : 'bg-slate-100 border-slate-200 text-slate-600'
      }`}
      aria-label={label || 'Language'}
    >
      <Globe className="w-3.5 h-3.5 mx-1 text-[#2563EB]" aria-hidden="true" />
      <Link
        href={esHref}
        hrefLang="es"
        className={`px-2 py-1 rounded-md transition-colors ${
          currentLocale === 'es'
            ? 'bg-[#2563EB] text-white shadow-xs'
            : isDark
            ? 'hover:text-white'
            : 'hover:text-[#101827]'
        }`}
      >
        ES
      </Link>
      <Link
        href={enHref}
        hrefLang="en"
        className={`px-2 py-1 rounded-md transition-colors ${
          currentLocale === 'en'
            ? 'bg-[#2563EB] text-white shadow-xs'
            : isDark
            ? 'hover:text-white'
            : 'hover:text-[#101827]'
        }`}
      >
        EN
      </Link>
    </div>
  );
};
