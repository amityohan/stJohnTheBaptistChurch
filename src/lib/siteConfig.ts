import { churchInfo } from '@/data/churchInfo';

const DISALLOWED_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\.\d+\.\d+\.\d+$/,
  /^0\.0\.0\.0$/,
  /\.local$/i,
  /\.vercel\.app$/i,
  /\.netlify\.app$/i,
  /\.pages\.dev$/i,
  /\.onrender\.com$/i,
  /\.ngrok/i,
];

function parseProductionSiteUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return null;
    }
    if (DISALLOWED_HOST_PATTERNS.some((pattern) => pattern.test(parsed.hostname))) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

const productionSiteUrl = parseProductionSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
const explicitIndexingFlag = process.env.NEXT_PUBLIC_ENABLE_INDEXING === 'true';

/**
 * Production indexing is enabled ONLY when both:
 * 1. NEXT_PUBLIC_SITE_URL is set to a valid, non-preview HTTPS production domain.
 * 2. NEXT_PUBLIC_ENABLE_INDEXING is explicitly set to "true".
 */
const isIndexingEnabled = Boolean(productionSiteUrl && explicitIndexingFlag);

export const siteConfig = {
  churchName: churchInfo.name,
  shortName: churchInfo.shortName,
  tamilName: churchInfo.tamilName,
  denomination: churchInfo.denomination,
  diocese: churchInfo.diocese,
  productionSiteUrl,
  isIndexingEnabled,
  titleTemplate: `%s | ${churchInfo.name}, Coonoor`,
  defaultTitle: `${churchInfo.name}, Coonoor — Official Website`,
  defaultDescription:
    'Official website of CSI St. John the Baptist Church, Mount Road, Coonoor, Tamil Nadu — Church of South India, Coimbatore Diocese. Sunday worship timings in Coonoor, parish history, ministries, leadership, and events.',
  locale: 'en_IN',
  /** Set once an official approved church exterior photograph is available */
  defaultOgImage: churchInfo.heroImagePath,
  social: churchInfo.social,
  contact: churchInfo.contact,
  address: churchInfo.address,
  branding: {
    logoPath: churchInfo.logoPath,
    themeColor: '#800020',
  },
} as const;

export function getCanonicalUrl(path: string): string | undefined {
  if (!siteConfig.productionSiteUrl) return undefined;
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.productionSiteUrl}${normalizedPath}`;
}
