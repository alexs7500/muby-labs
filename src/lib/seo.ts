import type { Metadata } from 'next';
import { PUBLIC_CONFIG, SITE_URL } from './config';
import { BlogArticle, Locale } from './i18n/types';
import { getDictionary } from './i18n';

export function buildLocalizedMetadata(
  locale: Locale,
  subPath: string,
  title: string,
  description: string
): Metadata {
  const cleanSub = subPath ? (subPath.startsWith('/') ? subPath : `/${subPath}`) : '';
  const canonicalUrl = `${SITE_URL}/${locale}${cleanSub}`;
  const enUrl = `${SITE_URL}/en${cleanSub}`;
  const esUrl = `${SITE_URL}/es${cleanSub}`;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        es: esUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: PUBLIC_CONFIG.siteName,
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      alternateLocale: locale === 'es' ? ['en_US'] : ['es_ES'],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function buildOrganizationJsonLd(locale: Locale) {
  const dict = getDictionary(locale);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'MUBY LABS',
        url: SITE_URL,
        slogan: dict.brand.slogan,
        description: dict.meta.homeDescription,
        email: PUBLIC_CONFIG.contactEmail,
        sameAs: [PUBLIC_CONFIG.linkedinUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/${locale}`,
        name: 'MUBY LABS',
        inLanguage: locale,
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#service`,
        name: 'MUBY LABS — International Web Development & Custom Software Agency',
        url: `${SITE_URL}/${locale}`,
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
        serviceType: [
          'Web Development',
          'Custom Software Development',
          'Inventory Management Systems',
          'Business Automation',
        ],
        areaServed: ['US', 'ES', 'MX', 'CO', 'CL', 'PE'],
        availableLanguage: ['English', 'Spanish'],
      },
    ],
  };
}

export function buildServiceJsonLd(locale: Locale) {
  const dict = getDictionary(locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: dict.services.categories.map((cat, idx) => ({
      '@type': 'Service',
      position: idx + 1,
      name: cat.title,
      description: cat.description,
      provider: {
        '@type': 'Organization',
        name: 'MUBY LABS',
        url: SITE_URL,
      },
    })),
  };
}

export function buildBlogPostingJsonLd(locale: Locale, article: BlogArticle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.metaDescription,
    inLanguage: locale,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      '@type': 'Organization',
      name: 'MUBY LABS',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'MUBY LABS',
      url: SITE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/${locale}/blog/${article.slug}`,
    },
  };
}
