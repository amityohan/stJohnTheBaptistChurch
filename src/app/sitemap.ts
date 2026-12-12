import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';

const publicRoutes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/worship', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/ministries', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/leadership', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/events', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/gallery', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Never emit localhost, preview, or unconfirmed domain URLs in sitemap.xml
  if (!siteConfig.productionSiteUrl) {
    return [];
  }

  const lastModified = new Date();

  return publicRoutes.map((route) => ({
    url: `${siteConfig.productionSiteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
