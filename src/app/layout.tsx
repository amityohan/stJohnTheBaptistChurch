import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter, Noto_Sans_Tamil } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/siteConfig';
import { getChurchJsonLd, getWebsiteJsonLd } from '@/lib/structuredData';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-tamil',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: siteConfig.branding.themeColor,
};

export const metadata: Metadata = {
  ...(siteConfig.productionSiteUrl
    ? { metadataBase: new URL(siteConfig.productionSiteUrl) }
    : {}),
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.defaultDescription,
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    siteName: `${siteConfig.churchName}, Coonoor`,
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    ...(siteConfig.productionSiteUrl ? { url: siteConfig.productionSiteUrl } : {}),
    ...(siteConfig.defaultOgImage && siteConfig.productionSiteUrl
      ? {
          images: [
            {
              url: siteConfig.defaultOgImage,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${inter.variable} ${notoSansTamil.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-ivory text-charcoal antialiased selection:bg-gold/25 selection:text-burgundy"
      >
        <JsonLd data={[getWebsiteJsonLd(), getChurchJsonLd()]} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-burgundy focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
