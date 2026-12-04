import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../../data/siteConfig';

/**
 * Navbar
 * Minimal floating navigation bar with scroll solidity transitions,
 * live active-section tracking, and mobile drawer menu.
 */
export function Navbar() {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const scrolledRef = useRef(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 40;
    if (next !== scrolledRef.current) {
      scrolledRef.current = next;
      setScrolled(next);
    }
  });

  // Track currently visible section for active nav indicator (supports lazy-mounted sections)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const observed = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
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
  }, []);

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
        }
        className="fixed top-3 right-0 left-0 z-50 px-3 sm:top-4 sm:px-6 lg:px-8"
      >
        <div
          className={[
            'mx-auto flex h-13 max-w-6xl items-center justify-between rounded-full border px-4 transition-all duration-500 sm:px-6',
            scrolled
              ? 'border-border-strong bg-bg/95 shadow-[0_12px_40px_rgba(0,0,0,0.7)] md:bg-bg/90 md:backdrop-blur-xl'
              : 'border-white/[0.08] bg-surface/90 md:bg-surface/55 md:backdrop-blur-md',
          ].join(' ')}
        >
          {/* Brand */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 focus-visible:outline-none"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125"
            />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-ink sm:text-sm">
              {SITE_META.brandName}
            </span>
          </a>

          {/* Desktop Navigation with active indicator */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={[
                    'group relative py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-250 ease-out hover:-translate-y-0.5',
                    isActive ? 'text-cyan' : 'text-ink-muted hover:text-ink',
                  ].join(' ')}
                >
                  <span>{link.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute right-0 bottom-0 left-0 h-px bg-cyan"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-px w-0 bg-cyan/70 transition-all duration-300 group-hover:w-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right status badge & mobile menu toggle */}
          <div className="flex items-center gap-2.5">
            <span
              title={SITE_META.registration.statusNote}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border-cyan bg-cyan/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {SITE_META.registration.navBadge}
            </span>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink-muted transition-all duration-200 hover:border-cyan hover:text-ink active:scale-95 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-x-3 top-20 z-40 rounded-2xl border border-border-strong bg-surface/98 p-5 shadow-2xl md:backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                    className={[
                      'flex items-center justify-between border-b border-border/60 py-3 font-mono text-xs uppercase tracking-[0.18em] transition-colors',
                      isActive ? 'text-cyan' : 'text-ink-muted hover:text-cyan',
                    ].join(' ')}
                  >
                    <span>{link.label}</span>
                    <span className="text-[10px] text-ink-subtle">0{idx + 1}</span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center justify-between pt-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                NEXT EDITION
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border-cyan bg-cyan/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {SITE_META.registration.navBadge}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
