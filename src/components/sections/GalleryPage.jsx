import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Expand } from 'lucide-react';
import { GALLERY_ARCHIVE, GALLERY_CATEGORIES } from '../../data/galleryData';
import { LightboxModal } from '../ui';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * GalleryPage
 * Dedicated full archive page rendering all 14 official TIC 2K26 photographs
 * with animated category filter pills, smooth staggered photo reveals,
 * and interactive full-resolution lightbox.
 */
export function GalleryPage({ onBackHome }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ARCHIVE.items;
    return GALLERY_ARCHIVE.items.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map = { all: GALLERY_ARCHIVE.items.length };
    for (const item of GALLERY_ARCHIVE.items) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation & Page Header */}
        <div className="space-y-6 border-b border-border pb-8">
          <motion.a
            href="#/"
            onClick={(e) => {
              if (onBackHome) {
                e.preventDefault();
                onBackHome();
              }
            }}
            whileHover={shouldReduceMotion ? undefined : { x: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-surface-soft"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Home</span>
          </motion.a>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                TIC 2K26 Photo Archive
              </span>

              <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Complete Event Gallery
              </h1>

              <p className="text-base leading-relaxed text-ink-muted">
                All {GALLERY_ARCHIVE.items.length} official photographs from Technocrats Innovation Challenge 2K26—from the coding floor to stage recognition.
              </p>
            </div>

            {/* Category Filter Pills with sliding layoutId highlight */}
            <div
              role="group"
              aria-label="Filter gallery photographs by category"
              className="flex flex-wrap gap-2"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setLightboxIndex(null);
                    }}
                    className={[
                      'relative inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm',
                      isActive
                        ? 'border-ink text-white'
                        : 'border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink',
                    ].join(' ')}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                    <span
                      className={[
                        'relative z-10 rounded-full px-1.5 py-0.5 text-[11px] transition-colors',
                        isActive ? 'bg-white/20 text-white' : 'bg-surface-soft text-ink-subtle',
                      ].join(' ')}
                    >
                      {counts[cat.id] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Aspect-Ratio-Preserving Responsive Masonry Grid */}
        <motion.div
          key={activeCategory}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.35, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT }
          }
          className="mt-8 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3"
        >
          {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open photograph ${item.index}: ${item.alt}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.36, delay: Math.min(idx * 0.035, 0.28), ease: EASE_OUT }
                }
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                className="group block w-full break-inside-avoid overflow-hidden rounded-2xl border border-border bg-surface text-left transition-shadow duration-200 hover:border-border-strong hover:shadow-[0_14px_34px_-18px_rgba(18,19,22,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              >
                <div
                  className="relative w-full overflow-hidden bg-surface-soft"
                  style={{ aspectRatio: `${item.origWidth} / ${item.origHeight}` }}
                >
                  <img
                    src={item.highSrc}
                    srcSet={`${item.thumbSrc} ${item.thumbWidth}w, ${item.highSrc} ${item.width}w, ${item.originalSrc} ${item.origWidth}w`}
                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 48vw, 95vw"
                    alt={item.alt}
                    width={item.origWidth}
                    height={item.origHeight}
                    loading="lazy"
                    decoding="async"
                    className={[
                      'h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]',
                      item.objectPosition,
                    ].join(' ')}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink/80 text-white opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:scale-105"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 text-xs">
                  <span className="font-medium text-ink">{item.categoryLabel}</span>
                  <span className="text-ink-subtle">#{item.index}</span>
                </div>
              </motion.button>
            ))}
        </motion.div>
      </div>

      <LightboxModal
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
