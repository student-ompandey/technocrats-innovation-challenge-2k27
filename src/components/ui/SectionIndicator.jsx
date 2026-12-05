import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SECTION_ITEMS = [
  { id: 'hero', label: 'Intro' },
  { id: 'journey', label: 'Journey' },
  { id: 'experience', label: 'Experience' },
  { id: 'stats', label: 'Impact' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'timeline', label: 'Timeline' },
];

/**
 * SectionIndicator
 * Signature desktop-only slim editorial scroll rail using IntersectionObserver.
 * Compact dot track never overlaps max-w-7xl content; labels surface gently on hover.
 */
export function SectionIndicator({ currentPage = 'home', onSelectSection }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    if (typeof window === 'undefined' || currentPage !== 'home') return undefined;

    const observed = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.02 }
    );

    const observeAll = () => {
      for (const item of SECTION_ITEMS) {
        const el = document.getElementById(item.id);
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

  if (currentPage !== 'home') return null;

  return (
    <aside
      aria-label="Section progress navigation"
      className="fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 xl:flex flex-col items-center gap-1 rounded-full border border-border/80 bg-surface/90 px-1.5 py-2 backdrop-blur-sm shadow-[0_6px_24px_-12px_rgba(18,19,22,0.12)]"
    >
      {SECTION_ITEMS.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveId(item.id);
              onSelectSection?.(item.id);
            }}
            aria-label={`Jump to ${item.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group relative flex h-5 w-5 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          >
            {isActive && (
              <motion.span
                layoutId="section-rail-active"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 360, damping: 30 }
                }
                className="absolute inset-0 rounded-full bg-accent-soft"
              />
            )}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink opacity-0 shadow-xs transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {item.label}
            </span>

            <span
              aria-hidden="true"
              className={[
                'relative z-10 h-1.5 w-1.5 rounded-full transition-transform duration-200',
                isActive
                  ? 'scale-125 bg-accent'
                  : 'bg-border-strong group-hover:bg-ink-subtle',
              ].join(' ')}
            />
          </button>
        );
      })}
    </aside>
  );
}
