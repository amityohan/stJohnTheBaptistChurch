'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { churchInfo, navigationLinks } from '@/data/churchInfo';

export function Navbar() {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    if (!drawer.open) {
      drawer.showModal();
    }

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }, []);

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 1));

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold) {
          if (drawer.open) drawer.close();
          setDrawerOpen(false);
        }
        if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] },
    );

    observer.observe(sheet);

    const handleScrollFallback = () => {
      const sheetWidth = sheet.offsetWidth || 1;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheetWidth));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    };

    const needsScrollFallback = !CSS.supports('animation-timeline: scroll()');
    if (needsScrollFallback) {
      scroller.addEventListener('scroll', handleScrollFallback, { passive: true });
    }

    const handleBackdropClick = (event: MouseEvent) => {
      if (!sheet.contains(event.target as Node)) {
        closeDrawer();
      }
    };

    const handleCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    };

    drawer.addEventListener('click', handleBackdropClick);
    drawer.addEventListener('cancel', handleCancel);

    return () => {
      observer.disconnect();
      if (needsScrollFallback) {
        scroller.removeEventListener('scroll', handleScrollFallback);
      }
      drawer.removeEventListener('click', handleBackdropClick);
      drawer.removeEventListener('cancel', handleCancel);
    };
  }, [closeDrawer]);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (drawer?.open) {
      drawer.close();
    }
  }, [pathname]);

  const isActivePath = (targetPath: string) =>
    targetPath === '/'
      ? pathname === '/'
      : pathname === targetPath || pathname.startsWith(`${targetPath}/`);

  return (
    <>
      <header className="bg-white">
        {/* Level 1: Upper Branding Header — Warm White / Ivory */}
        <div className="border-b border-gold/45 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-8 sm:py-2.5">
            {/* Left: Primary Church Identity */}
            <Link
              href="/"
              className="group flex min-w-0 items-center gap-2.5 focus-visible:outline-gold sm:gap-3"
            >
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/60 bg-white p-0.5 sm:h-12 sm:w-12">
                <Image
                  src={churchInfo.logoPath}
                  alt={`${churchInfo.name} official logo`}
                  width={48}
                  height={48}
                  priority
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="min-w-0">
                <span className="block font-serif text-base leading-tight font-semibold text-burgundy sm:text-xl lg:text-[1.4rem]">
                  {churchInfo.name}
                </span>
                <span className="font-tamil block text-[11px] font-medium leading-tight text-[#6B21A8] sm:text-xs">
                  {churchInfo.tamilName}
                </span>
                <span className="block text-[10px] font-medium tracking-[0.1em] text-muted sm:text-[11px]">
                  Coonoor, The Nilgiris
                </span>
              </div>
            </Link>

            {/* Right: Secondary Diocesan Identity */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="hidden text-right md:block">
                <p className="font-serif text-sm font-semibold leading-tight text-burgundy">
                  Church of South India
                </p>
                <p className="text-[11px] font-medium tracking-wide text-charcoal/85">
                  {churchInfo.diocese}
                </p>
                <p className="font-serif text-[11px] leading-tight italic text-muted">
                  “That They All May Be One.”
                </p>
              </div>
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-white p-0.5 sm:h-11 sm:w-11">
                <Image
                  src={churchInfo.dioceseLogoPath}
                  alt="CSI Coimbatore Diocese official logo"
                  width={44}
                  height={44}
                  priority
                  className="h-full w-full object-contain"
                />
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Level 2: Sticky Burgundy Navigation Bar */}
      <div className="sticky top-0 z-40 border-b border-burgundy-deep bg-burgundy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
          {/* Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="hidden w-full lg:block">
            <ul className="flex items-center justify-center gap-1 xl:gap-2">
              {navigationLinks.map((item) => {
                const active = isActivePath(item.path);
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      aria-current={active ? 'page' : undefined}
                      className={`inline-flex min-h-10 items-center px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                        active
                          ? 'border-b-2 border-gold text-white font-semibold'
                          : 'border-b-2 border-transparent text-ivory/90 hover:border-gold/60 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile / Tablet Compact Burgundy Bar */}
          <div className="flex w-full items-center justify-between py-2 lg:hidden">
            <div className="min-w-0 pr-3">
              <p className="truncate text-xs font-medium text-ivory/95">
                Church of South India · {churchInfo.diocese}
              </p>
              <p className="truncate font-serif text-[11px] italic text-gold">
                “That They All May Be One.”
              </p>
            </div>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex min-h-10 items-center gap-2 border border-gold/50 bg-burgundy-deep/60 px-3.5 py-1.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:border-gold hover:bg-burgundy-deep"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              Menu
            </button>
          </div>
        </div>
      </div>

      {/* Native <dialog> Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-navigation-drawer"
        className="Drawer"
        aria-label="Mobile navigation menu"
      >
        <div ref={scrollerRef} className="Drawer-scroller">
          <nav ref={sheetRef} aria-label="Mobile navigation" className="Drawer-sheet">
            <div className="flex items-center justify-between gap-3 border-b border-border bg-white px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/60 bg-white p-0.5">
                  <Image
                    src={churchInfo.logoPath}
                    alt={`${churchInfo.name} official logo`}
                    width={40}
                    height={40}
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <p className="font-serif text-base font-semibold leading-tight text-burgundy">
                    {churchInfo.shortName}
                  </p>
                  <p className="font-tamil text-[11px] font-medium text-[#6B21A8]">
                    {churchInfo.tamilName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-border bg-white text-burgundy hover:border-gold"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ul className="divide-y divide-border/70 px-5 py-2">
              {navigationLinks.map((item) => {
                const active = isActivePath(item.path);
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      onClick={closeDrawer}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-12 items-center justify-between py-3 text-base font-medium transition-colors ${
                        active ? 'font-semibold text-burgundy' : 'text-charcoal hover:text-burgundy'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <span aria-hidden="true" className="h-1.5 w-1.5 bg-gold" />}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-border bg-beige-light px-5 py-4 text-xs leading-relaxed text-muted">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-white p-0.5">
                  <Image
                    src={churchInfo.dioceseLogoPath}
                    alt="CSI Coimbatore Diocese official logo"
                    width={32}
                    height={32}
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <p className="font-medium text-burgundy">
                    {churchInfo.denomination} · {churchInfo.diocese}
                  </p>
                  <p className="font-serif italic text-muted">“That They All May Be One.”</p>
                </div>
              </div>
              <p className="mt-2.5">Mount Road, Kumaran Nagar, Coonoor – 643102</p>
              <p className="mt-1">
                Phone:{' '}
                <a
                  href={churchInfo.contact.phoneHref}
                  className="font-medium text-burgundy underline"
                >
                  {churchInfo.contact.phone}
                </a>
              </p>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
