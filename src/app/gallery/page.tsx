import type { Metadata } from 'next';
import { galleryCategories, galleryItems, throughTheYearsPhotos } from '@/data/gallery';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbJsonLd } from '@/lib/structuredData';
import { JsonLd } from '@/components/JsonLd';
import { GalleryClient } from '@/components/GalleryClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Our Gallery',
  description:
    'A curated photography gallery of CSI St. John the Baptist Church, Coonoor — architecture, sanctuary interior, heritage through the years, ministries, and parish fellowship.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ])}
      />

      {/* Compact Editorial Gallery Header on Ivory Background */}
      <section className="border-b border-border bg-ivory pt-10 pb-8 sm:pt-14 sm:pb-10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
            Faith, Fellowship &amp; Heritage
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-burgundy sm:text-5xl">
            Our Gallery
          </h1>
          <div className="mt-4 h-px w-14 bg-gold" aria-hidden="true" />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            A glimpse into the life, heritage and community of St. John the Baptist Church,
            Coonoor.
          </p>
        </div>
      </section>

      <GalleryClient
        items={galleryItems}
        categories={galleryCategories}
        throughTheYears={throughTheYearsPhotos}
      />
    </>
  );
}
