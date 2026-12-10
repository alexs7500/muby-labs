import { enDictionary } from './en';
import { esDictionary } from './es';
import { Dictionary, Locale, SUPPORTED_LOCALES } from './types';

export function isValidLocale(lang: string): lang is Locale {
  return SUPPORTED_LOCALES.includes(lang as Locale);
}

export function getDictionary(locale: Locale): Dictionary {
  return locale === 'es' ? esDictionary : enDictionary;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = clean.split('/');
  if (segments[1] === 'en' || segments[1] === 'es') {
    segments[1] = targetLocale;
    return segments.join('/') || `/${targetLocale}`;
  }
  return `/${targetLocale}${clean === '/' ? '' : clean}`;
}

export function buildLocaleUrl(locale: Locale, subPath = ''): string {
  const normalizedSub = subPath ? (subPath.startsWith('/') ? subPath : `/${subPath}`) : '';
  return `/${locale}${normalizedSub}`;
}
