import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * LightboxModal
 * Full-screen responsive photography viewer loading originalSrc photography on demand.
 * Animates open/close transitions and directional image switching inside
 * a fixed stage height to avoid layout jumps across aspect ratios.
 */
export function LightboxModal({ items = [], activeIndex, onClose, onChangeIndex }) {
  const shouldReduceMotion = useReducedMotion();
  const touchStartXRef = useRef(null);
  const [direction, setDirection] = useState(1);
  const [imgLoaded, setImgLoaded] = useState(false);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setImgLoaded(false);
  }, [current?.id]);

  const goPrev = useCallback(() => {
    if (!items.length || activeIndex === null) return;
    setDirection(-1);
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (!items.length || activeIndex === null) return;
    setDirection(1);
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, goNext, goPrev]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${current.alt}`}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141518]/94 p-4 backdrop-blur-sm sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 text-white"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
              <span className="text-xs font-medium text-white/75">
                {current.categoryLabel}
              </span>
            </div>

            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </motion.button>
          </div>

          {/* Center Fixed-Height Image Stage (prevents layout jumps on switch) */}
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="relative mx-auto my-auto flex w-full max-w-6xl items-center justify-center gap-3 sm:gap-5"
          >
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              onClick={goPrev}
              aria-label="Previous photograph"
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>

            <div className="relative flex h-[62vh] w-full items-center justify-center overflow-hidden sm:h-[74vh]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={current.id}
                  custom={direction}
                  src={current.originalSrc || current.fullSrc}
                  alt={current.alt}
                  width={current.origWidth || current.width}
                  height={current.origHeight || current.height}
                  decoding="async"
                  onLoad={() => setImgLoaded(true)}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction * 22 }
                  }
                  animate={{ opacity: imgLoaded ? 1 : 0.72, x: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -22 }
                  }
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  className="max-h-[62vh] w-auto max-w-full rounded-xl object-contain sm:max-h-[74vh]"
                />
              </AnimatePresence>
            </div>

            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              onClick={goNext}
              aria-label="Next photograph"
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </motion.div>

          {/* Bottom Caption & Mobile Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-center text-xs text-white/80 sm:text-left sm:text-sm">
              {current.alt}
            </p>

            <div className="flex items-center justify-center gap-3 sm:hidden">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-medium text-white active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-medium text-white active:scale-95"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
