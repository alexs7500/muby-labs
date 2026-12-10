import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';
import { getDictionary } from '@/lib/i18n';
import { SUPPORTED_LOCALES } from '@/lib/i18n/types';

const STATIC_SUBPATHS = [
  { path: '', priority: 1.0, freq: 'weekly' as const },
  { path: '/services', priority: 0.9, freq: 'weekly' as const },
  { path: '/solutions', priority: 0.9, freq: 'weekly' as const },
  { path: '/explore-designs', priority: 0.9, freq: 'weekly' as const },
  { path: '/project-configurator', priority: 0.9, freq: 'weekly' as const },
  { path: '/portfolio', priority: 0.9, freq: 'weekly' as const },
  { path: '/about', priority: 0.8, freq: 'monthly' as const },
  { path: '/blog', priority: 0.85, freq: 'weekly' as const },
  { path: '/contact', priority: 0.9, freq: 'monthly' as const },
  { path: '/demos/dental-clinic', priority: 0.75, freq: 'monthly' as const },
  { path: '/demos/inventory-system', priority: 0.75, freq: 'monthly' as const },
  { path: '/demos/ecommerce', priority: 0.75, freq: 'monthly' as const },
  { path: '/demos/crm', priority: 0.75, freq: 'monthly' as const },
  { path: '/demos/corporate-website', priority: 0.75, freq: 'monthly' as const },
  { path: '/demos/business-management', priority: 0.75, freq: 'monthly' as const },
  { path: '/privacy', priority: 0.3, freq: 'yearly' as const },
  { path: '/terms', priority: 0.3, freq: 'yearly' as const },
  { path: '/cookies', priority: 0.3, freq: 'yearly' as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const item of STATIC_SUBPATHS) {
    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}${item.path}`,
        lastModified: new Date(),
        changeFrequency: item.freq,
        priority: item.priority,
        alternates: {
          languages: {
            en: `${SITE_URL}/en${item.path}`,
            es: `${SITE_URL}/es${item.path}`,
          },
        },
      });
    }
  }

  for (const locale of SUPPORTED_LOCALES) {
    const dict = getDictionary(locale);
    for (const article of dict.blog.articles) {
      entries.push({
        url: `${SITE_URL}/${locale}/blog/${article.slug}`,
        lastModified: new Date(article.publishedAt),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  return entries;
}
