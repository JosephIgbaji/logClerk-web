import type { MetadataRoute } from 'next';
import { DOCS_ARTICLES } from '@/lib/docs-catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://logclerk.dev';
  const now = new Date();

  const staticRoutes = [
    '',
    '/pricing',
    '/solutions',
    '/integrations',
    '/partners',
    '/resources',
    '/docs',
    '/contact',
    '/security',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const docRoutes = DOCS_ARTICLES.map((doc) => ({
    url: `${baseUrl}/docs/${doc.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...docRoutes];
}
