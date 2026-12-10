import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  galleryCategories,
  galleryItems,
  type GalleryCategoryId,
} from '../data/gallery';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export function GalleryPage() {
  usePageMeta({
    title: 'Photo Gallery',
    description:
      'Photographs of parish life, Sunday School, Youth Fellowship, and ministries at CSI St. John the Baptist Church, Coonoor.',
  });

  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Only show categories that currently contain photographs (plus "All Photographs")
  const availableCategories = useMemo(() => {
    const populated = new Set(galleryItems.map((item) => item.category));
    return galleryCategories.filter((cat) => cat.id === 'all' || populated.has(cat.id));
  }, []);

  const upcomingCategories = useMemo(() => {
    const populated = new Set(galleryItems.map((item) => item.category));
    return galleryCategories.filter((cat) => cat.id !== 'all' && !populated.has(cat.id));
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const openLightbox = useCallback((index: number) => {
    setSelectedIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, []);

  const showPrevious = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
  }, [filteredItems.length]);

  // Sync dialog close (including Esc) & light-dismiss fallback when closedby is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelectedIndex(null);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!dialog.open) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('keydown', handleKeyDown);

    // Fallback light-dismiss for browsers without HTMLDialogElement.prototype.closedBy
    let cleanupLightDismiss: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutsideContent = (e: PointerEvent) => {
        const content = dialog.querySelector('[data-lightbox-content]');
        if (!content) return false;
        const r = content.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutsideContent(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutsideContent(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupLightDismiss = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('keydown', handleKeyDown);
      cleanupLightDismiss?.();
    };
  }, [showNext, showPrevious]);

  const activePhoto = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <>
      <PageHero
        eyebrow="Parish Life in Photographs"
        title="Photo Gallery"
        subtitle="Moments of worship, fellowship, and ministry from CSI St. John the Baptist Church, Coonoor."
      />

      <section aria-labelledby="gallery-grid-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 id="gallery-grid-heading" className="sr-only">
            Church photograph collection
          </h2>

          {/* Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2 border-b border-border pb-6"
          >
            {availableCategories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`min-h-11 border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors sm:text-sm ${
                    isActive
                      ? 'border-navy bg-navy text-white'
                      : 'border-border bg-white text-navy hover:border-gold'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Responsive Image Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((photo, index) => (
              <Reveal key={photo.id} delay={index * 0.05}>
                <figure className="overflow-hidden border border-border bg-white">
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    aria-label={`View larger photograph: ${photo.caption}`}
                    className="group block w-full text-left focus-visible:outline-gold"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-beige-light">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        width={photo.width}
                        height={photo.height}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                  <figcaption className="border-t border-border px-4 py-3.5 text-sm font-medium text-charcoal">
                    {photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          {/* Note on Upcoming Collections */}
          {upcomingCategories.length > 0 && (
            <Reveal className="mt-14 border border-border bg-beige-light p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                Expanding Our Archive
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Additional parish photographs—including{' '}
                {upcomingCategories.map((c) => c.label).join(', ')}—are being curated by the church
                administration and will be added to this gallery as they become available.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      {/* Native <dialog> Modal Lightbox (modern-web-guidance: dialog) */}
      <dialog
        ref={dialogRef}
        className="Lightbox"
        aria-label={activePhoto ? activePhoto.caption : 'Photograph lightbox'}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {activePhoto && (
          <div
            data-lightbox-content
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center px-4 py-6 sm:px-8"
          >
            <div className="mb-3 flex w-full items-center justify-between text-ivory">
              <p className="text-xs font-medium tracking-wider text-ivory/75 uppercase">
                {(selectedIndex ?? 0) + 1} / {filteredItems.length}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                aria-label="Close photograph viewer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-ivory/30 bg-navy-deep/80 text-white transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex w-full items-center justify-center">
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous photograph"
                  className="mr-2 inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center border border-ivory/30 bg-navy-deep/80 text-white transition-colors hover:border-gold hover:text-gold sm:mr-4"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
              )}

              <figure className="flex flex-col items-center">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[72vh] w-auto max-w-full border border-ivory/20 object-contain"
                />
                <figcaption className="mt-4 text-center font-serif text-xl text-ivory">
                  {activePhoto.caption}
                </figcaption>
              </figure>

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="ml-2 inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center border border-ivory/30 bg-navy-deep/80 text-white transition-colors hover:border-gold hover:text-gold sm:ml-4"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
