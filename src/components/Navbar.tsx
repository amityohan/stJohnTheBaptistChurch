import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { churchInfo, navigationLinks } from '../data/churchInfo';

export function Navbar() {
  const { pathname } = useLocation();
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

  // Close mobile drawer when route changes
  useEffect(() => {
    const drawer = drawerRef.current;
    if (drawer?.open) {
      drawer.close();
      setDrawerOpen(false);
    }
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-ivory/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          {/* Brand & Reserved Logo Slot */}
          <Link
            to="/"
            className="group flex min-h-11 items-center gap-3.5 focus-visible:outline-gold"
          >
            {churchInfo.logoPath ? (
              <img
                src={churchInfo.logoPath}
                alt={`${churchInfo.name} official emblem`}
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
            ) : (
              /* Reserved slot for official church logo once provided — clean typographic monogram */
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/70 bg-navy font-serif text-base font-semibold tracking-wider text-gold transition-colors group-hover:border-gold"
              >
                SJ
              </span>
            )}
            <div className="min-w-0">
              <span className="block font-serif text-lg leading-tight font-semibold text-navy sm:text-xl">
                {churchInfo.name}
              </span>
              <span className="block text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
                {churchInfo.diocese} · Coonoor
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {navigationLinks.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `inline-flex min-h-11 items-center px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-b-2 border-gold text-navy'
                          : 'text-charcoal/85 hover:text-navy'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border bg-white text-navy transition-colors hover:border-gold hover:bg-beige-light lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Native <dialog> Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-navigation-drawer"
        className="Drawer"
        aria-label="Mobile navigation menu"
      >
        <div ref={scrollerRef} className="Drawer-scroller">
          <nav ref={sheetRef} aria-label="Mobile navigation" className="Drawer-sheet">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <p className="font-serif text-lg font-semibold text-navy">{churchInfo.shortName}</p>
                <p className="font-tamil text-xs text-muted">{churchInfo.tamilName}</p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border bg-white text-navy hover:border-gold"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ul className="divide-y divide-border/70 px-5 py-2">
              {navigationLinks.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={closeDrawer}
                    className={({ isActive }) =>
                      `flex min-h-12 items-center justify-between py-3 text-base font-medium transition-colors ${
                        isActive ? 'text-navy font-semibold' : 'text-charcoal hover:text-navy'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 bg-gold"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="border-t border-border bg-beige-light px-5 py-4 text-xs leading-relaxed text-muted">
              <p className="font-medium text-navy">{churchInfo.denomination}</p>
              <p>{churchInfo.diocese}</p>
              <p className="mt-1">Mount Road, Kumaran Nagar, Coonoor – 643102</p>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
