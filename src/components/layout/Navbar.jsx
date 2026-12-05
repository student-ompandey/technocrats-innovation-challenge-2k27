import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../../data/siteConfig';

/**
 * Navbar
 * Lightweight sticky warm-ivory navigation with layoutId active pill indicator,
 * smooth mobile drawer transitions, and crisp press feedback.
 */
export function Navbar({
  currentPage = 'home',
  onNavigateHomeSection,
  onNavigateHome,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('experience');

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onScroll = () => {
      const next = window.scrollY > 16;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || currentPage !== 'home') return undefined;
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const observed = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    const observeAll = () => {
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      }
    };

    observeAll();
    const mainEl = document.querySelector('main');
    const mutationObserver = mainEl
      ? new MutationObserver(() => observeAll())
      : null;
    if (mutationObserver && mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, [currentPage]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateHomeSection?.(id);
  };

  const handleBrandClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateHome?.();
  };

  return (
    <header
      className={[
        'sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-200',
        scrolled
          ? 'border-b border-border bg-bg/92 backdrop-blur-md shadow-[0_4px_20px_-12px_rgba(18,19,22,0.08)]'
          : 'border-b border-transparent bg-bg/85 backdrop-blur-sm',
      ].join(' ')}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Technocrats Brand */}
        <motion.a
          href="#/"
          onClick={handleBrandClick}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          className="group flex items-center gap-2.5 rounded-lg text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          <img
            src={SITE_META.branding.emblem}
            alt={SITE_META.branding.emblemAlt}
            width={SITE_META.branding.emblemWidth}
            height={SITE_META.branding.emblemHeight}
            decoding="sync"
            className="h-9 w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-10"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-ink sm:text-base">
              {SITE_META.brandName}
            </span>
            <span className="text-[11px] font-medium text-ink-subtle">
              Innovation Challenge
            </span>
          </div>
        </motion.a>

        {/* Desktop Nav with sliding layoutId pill */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              currentPage === 'gallery'
                ? link.id === 'gallery'
                : activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={[
                  'relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200',
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
                ].join(' ')}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 360, damping: 30 }
                    }
                    className="absolute inset-0 rounded-full bg-surface-soft"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Pill CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <span
            title={SITE_META.registration.statusNote}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-ink shadow-[0_1px_2px_rgba(18,19,22,0.04)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {SITE_META.registration.navBadge}
          </span>

          <motion.button
            type="button"
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-surface-soft md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-surface shadow-lg md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link, idx) => {
                const isActive =
                  currentPage === 'gallery'
                    ? link.id === 'gallery'
                    : activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.2, delay: idx * 0.04 }
                    }
                    className={[
                      'rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-surface-soft text-accent'
                        : 'text-ink-muted hover:bg-surface-soft/70 hover:text-ink',
                    ].join(' ')}
                  >
                    {link.label}
                  </motion.a>
                );
              })}

              <div className="mt-2 border-t border-border pt-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3.5 py-1.5 text-xs font-medium text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {SITE_META.registration.navBadge}
                </span>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
