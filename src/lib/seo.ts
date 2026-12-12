import type { Metadata } from 'next';
import { getCanonicalUrl, siteConfig } from './siteConfig';

interface PageMetadataOptions {
  /** Page-specific title (rendered with template: "Page Name | CSI St. John the Baptist Church, Coonoor") */
  title?: string;
  /** Absolute title override (used for Homepage) */
  absoluteTitle?: string;
  description: string;
  path: string;
  /** Optional approved Open Graph image path (only include approved church images) */
  ogImage?: string | null;
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  ogImage,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = getCanonicalUrl(path);
  const resolvedOgImage = ogImage ?? siteConfig.defaultOgImage;
  const fullOgTitle =
    absoluteTitle ??
    (title ? `${title} | ${siteConfig.churchName}, Coonoor` : siteConfig.defaultTitle);

  return {
    ...(absoluteTitle
      ? { title: { absolute: absoluteTitle } }
      : title
        ? { title }
        : {}),
    description,
    ...(canonicalUrl
      ? {
          alternates: {
            canonical: canonicalUrl,
          },
        }
      : {}),
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      siteName: `${siteConfig.churchName}, Coonoor`,
      title: fullOgTitle,
      description,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      ...(resolvedOgImage && siteConfig.productionSiteUrl
        ? {
            images: [
              {
                url: resolvedOgImage,
                alt: `${siteConfig.churchName}, Coonoor`,
              },
            ],
          }
        : {}),
    },
    robots: siteConfig.isIndexingEnabled
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
          },
        }
      : {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        },
  };
}
