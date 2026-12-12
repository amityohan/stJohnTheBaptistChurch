'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { GalleryCategory, GalleryCategoryId, GalleryItem } from '@/data/gallery';
import { Reveal } from './Reveal';

interface GalleryClientProps {
  items: GalleryItem[];
  categories: GalleryCategory[];
  throughTheYears: {
    historical: GalleryItem;
    present: GalleryItem;
  };
}

interface ViewerState {
  list: GalleryItem[];
  index: number;
}

export function GalleryClient({ items, categories, throughTheYears }: GalleryClientProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [viewer, setViewer] = useState<ViewerState | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const sortedItems = useMemo(
    () => [...items].sort((a, b) => a.displayOrder - b.displayOrder),
    [items],
  );

  // Only show categories that contain at least one photograph
  const availableCategories = useMemo(() => {
    const populated = new Set(sortedItems.flatMap((item) => item.categories));
    return categories.filter((cat) => cat.id === 'all' || populated.has(cat.id));
  }, [categories, sortedItems]);

  // Deduplicated unique photographs for the active category
  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return sortedItems;
    return sortedItems.filter((item) => item.categories.includes(activeCategory));
  }, [activeCategory, sortedItems]);

  const openViewer = useCallback((list: GalleryItem[], index: number) => {
    setViewer({ list, index });
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeViewer = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, []);

  const showPrevious = useCallback(() => {
    setViewer((prev) =>
      prev
        ? {
            list: prev.list,
            index: (prev.index - 1 + prev.list.length) % prev.list.length,
          }
        : null,
    );
  }, []);

  const showNext = useCallback(() => {
    setViewer((prev) =>
      prev
        ? {
            list: prev.list,
            index: (prev.index + 1) % prev.list.length,
          }
        : null,
    );
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setViewer(null);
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

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || !viewer || viewer.list.length <= 1) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) >= 45) {
      if (delta < 0) showNext();
      else showPrevious();
    }
  };

  const activePhoto = viewer ? viewer.list[viewer.index] : null;
  const throughTheYearsList = useMemo(
    () => [throughTheYears.historical, throughTheYears.present],
    [throughTheYears.historical, throughTheYears.present],
  );

  return (
    <>
      {/* Main Editorial Masonry Gallery */}
      <section aria-labelledby="gallery-collection-heading" className="bg-ivory py-8 sm:py-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <h2 id="gallery-collection-heading" className="sr-only">
            Parish photograph exhibition
          </h2>

          {/* Clean Horizontal Category Filter Bar */}
          <div className="border-b border-border pb-3">
            <div
              role="group"
              aria-label="Filter photographs by category"
              className="no-scrollbar -mx-5 flex items-center gap-6 overflow-x-auto px-5 lg:mx-0 lg:gap-8 lg:px-0"
            >
              {availableCategories.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    aria-pressed={isActive}
                    className={`relative min-h-10 shrink-0 whitespace-nowrap pb-2.5 text-sm transition-colors ${
                      isActive
                        ? 'border-b-2 border-burgundy font-semibold text-burgundy'
                        : 'border-b-2 border-transparent font-normal text-muted hover:text-burgundy'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive Editorial Masonry Columns — Large, Natural Aspect Ratios */}
          <div
            key={activeCategory}
            className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3"
          >
            {filteredItems.map((photo, index) => (
              <Reveal key={photo.id} delay={Math.min(index * 0.025, 0.15)} className="mb-6 break-inside-avoid">
                <figure>
                  <button
                    type="button"
                    onClick={() => openViewer(filteredItems, index)}
                    aria-label={`Open full-screen photograph: ${photo.caption ?? photo.alt}`}
                    className="group relative block w-full overflow-hidden rounded-[3px] bg-beige-light text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      priority={index < 4}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-[2px] bg-black/55 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>
                  {photo.caption && (
                    <figcaption className="mt-2 px-0.5 text-xs leading-relaxed text-muted">
                      {photo.caption}
                    </figcaption>
                  )}
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Historical Section — Through the Years */}
      <section
        aria-labelledby="through-the-years-gallery-heading"
        className="border-t border-border bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Heritage Archive
            </p>
            <h2
              id="through-the-years-gallery-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Through the Years
            </h2>
            <div className="mt-4 h-px w-14 bg-gold" aria-hidden="true" />
            <p className="mt-4 text-base text-muted">Preserving our heritage since 1893.</p>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2 md:items-start">
            {throughTheYearsList.map((photo, idx) => (
              <Reveal key={photo.id} delay={idx * 0.06}>
                <figure>
                  <button
                    type="button"
                    onClick={() => openViewer(throughTheYearsList, idx)}
                    aria-label={`Open full-screen photograph: ${photo.caption ?? photo.alt}`}
                    className="group relative block w-full overflow-hidden rounded-[3px] bg-beige-light text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-[2px] bg-black/55 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>
                  <figcaption className="mt-3 font-serif text-xl font-medium text-burgundy">
                    {photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Native <dialog> Image Viewer */}
      <dialog
        ref={dialogRef}
        className="Lightbox"
        aria-label={activePhoto ? activePhoto.caption ?? activePhoto.alt : 'Full-screen image viewer'}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {activePhoto && viewer && (
          <div
            data-lightbox-content
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex max-h-[96vh] w-full max-w-6xl flex-col items-center px-4 py-5 sm:px-8"
          >
            {/* Top Viewer Bar: Counter, Category & Close */}
            <div className="mb-3 flex w-full items-center justify-between gap-4 text-ivory">
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-[0.16em] text-ivory/80 uppercase">
                  {viewer.index + 1} of {viewer.list.length}
                  <span aria-hidden="true" className="mx-2 text-gold/70">
                    ·
                  </span>
                  <span className="text-gold">{activePhoto.categoryLabel}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={closeViewer}
                autoFocus
                aria-label="Close image viewer"
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-white/25 bg-black/40 text-white transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Center Photograph & Navigation Arrows */}
            <div className="relative flex w-full items-center justify-center">
              {viewer.list.length > 1 && (
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous photograph"
                  className="mr-2 inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center border border-white/25 bg-black/45 text-white transition-colors hover:border-gold hover:text-gold sm:mr-4"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
              )}

              <figure className="flex flex-col items-center">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  sizes="(max-width: 768px) 92vw, 1200px"
                  className="max-h-[76vh] w-auto max-w-full rounded-[2px] object-contain"
                />
                {activePhoto.caption && (
                  <figcaption className="mt-4 text-center font-serif text-xl text-ivory">
                    {activePhoto.caption}
                  </figcaption>
                )}
              </figure>

              {viewer.list.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="ml-2 inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center border border-white/25 bg-black/45 text-white transition-colors hover:border-gold hover:text-gold sm:ml-4"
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
