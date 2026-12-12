import { churchInfo } from '@/data/churchInfo';
import type { ChurchEvent } from '@/data/events';
import { getCanonicalUrl, siteConfig } from './siteConfig';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: churchInfo.address.line1,
  addressLocality: churchInfo.address.city,
  addressRegion: churchInfo.address.state,
  postalCode: churchInfo.address.postalCode,
  addressCountry: 'IN',
};

export function getWebsiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${churchInfo.name}, Coonoor`,
    alternateName: churchInfo.tamilName,
    description: siteConfig.defaultDescription,
    inLanguage: 'en-IN',
    ...(siteConfig.productionSiteUrl ? { url: siteConfig.productionSiteUrl } : {}),
  };
}

export function getChurchJsonLd(): Record<string, unknown> {
  const sameAs = [churchInfo.social.facebook.url, churchInfo.social.youtube.url];

  return {
    '@context': 'https://schema.org',
    '@type': 'Church',
    name: churchInfo.name,
    alternateName: [churchInfo.shortName, churchInfo.tamilName],
    description: churchInfo.briefIntroduction,
    foundingDate: String(churchInfo.establishedYear),
    telephone: churchInfo.contact.phoneInternational,
    address: postalAddress,
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Coonoor, The Nilgiris District, Tamil Nadu, India',
    },
    parentOrganization: {
      '@type': 'Organization',
      name: `${churchInfo.denomination} — ${churchInfo.diocese}`,
    },
    hasMap: churchInfo.social.googleMaps.url,
    sameAs,
    ...(siteConfig.productionSiteUrl ? { url: siteConfig.productionSiteUrl } : {}),
    ...(churchInfo.contact.email ? { email: churchInfo.contact.email } : {}),
    ...(siteConfig.productionSiteUrl
      ? {
          logo: `${siteConfig.productionSiteUrl}${churchInfo.logoPath}`,
          image: [
            `${siteConfig.productionSiteUrl}${churchInfo.heroImagePath}`,
            `${siteConfig.productionSiteUrl}${churchInfo.photos.exterior[1].src}`,
          ],
        }
      : {}),
  };
}

export function getBreadcrumbJsonLd(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const url = getCanonicalUrl(item.path);
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        ...(url ? { item: url } : {}),
      };
    }),
  };
}

/**
 * Generates Schema.org Event JSON-LD only for events with confirmed ISO dates.
 */
export function getEventsJsonLd(events: ChurchEvent[]): Record<string, unknown>[] {
  return events
    .filter((event): event is ChurchEvent & { date: string } => Boolean(event.date))
    .map((event) => ({
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: event.title,
      startDate: event.date,
      description: event.description,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: event.venue ?? `${churchInfo.name}, Coonoor`,
        address: postalAddress,
      },
      organizer: {
        '@type': 'Church',
        name: `${churchInfo.name}, Coonoor`,
        ...(siteConfig.productionSiteUrl ? { url: siteConfig.productionSiteUrl } : {}),
      },
    }));
}
