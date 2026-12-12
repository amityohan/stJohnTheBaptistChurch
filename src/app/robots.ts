import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';

export default function robots(): MetadataRoute.Robots {
  // Block crawling on local, staging, and preview deployments until
  // both NEXT_PUBLIC_SITE_URL (valid production HTTPS) and NEXT_PUBLIC_ENABLE_INDEXING=true are set.
  if (!siteConfig.isIndexingEnabled || !siteConfig.productionSiteUrl) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/'],
    },
    sitemap: `${siteConfig.productionSiteUrl}/sitemap.xml`,
  };
}
