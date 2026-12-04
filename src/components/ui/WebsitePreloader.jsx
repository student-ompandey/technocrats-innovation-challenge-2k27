import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Cpu } from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1];

function prefersReducedMotionSync() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * WebsitePreloader
 * Branded near-black cinematic opening sequence (~1.35s–1.8s):
 * Icon/Mark -> TECHNOCRATS / INNOVATION CHALLENGE -> TIC 2K27
 * -> thin progress trace -> INITIALIZING EXPERIENCE... -> smooth fade out.
 * Skips immediately when prefers-reduced-motion is active; never replays on hash navigation.
 */
export function WebsitePreloader() {
  const hookReducedMotion = useReducedMotion();
  const shouldReduceMotion = Boolean(hookReducedMotion || prefersReducedMotionSync());
  const [visible, setVisible] = useState(() => !prefersReducedMotionSync());

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    if (shouldReduceMotion) {
      document.body.style.overflow = '';
      setVisible(false);
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    let minElapsed = false;
    let docReady = document.readyState === 'complete';
    let dismissed = false;

    const triggerDismiss = () => {
      if (dismissed) return;
      dismissed = true;
      document.body.style.overflow = '';
      setVisible(false);
    };

    const tryDismiss = () => {
      if (minElapsed && docReady) {
        triggerDismiss();
      }
    };

    const minTimer = setTimeout(() => {
      minElapsed = true;
      tryDismiss();
    }, 1350);

    // Hard safety cap so slow external resources/errors never trap the preloader
    const safetyTimer = setTimeout(() => {
      triggerDismiss();
    }, 1900);

    const onLoad = () => {
      docReady = true;
      tryDismiss();
    };

    if (!docReady) {
      window.addEventListener('load', onLoad, { once: true });
    }

    return () => {
      clearTimeout(minTimer);
      clearTimeout(safetyTimer);
      window.removeEventListener('load', onLoad);
      document.body.style.overflow = '';
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="tic-preloader"
          role="status"
          aria-live="polite"
          aria-label="Initializing Technocrats Innovation Challenge 2K27"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.42, ease: EASE_OUT },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-bg px-6 select-none"
        >
          {/* Subtle architectural background grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-arch-grid opacity-45"
          />

          {/* Pre-feathered cyan & orange ambient light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: [
                'radial-gradient(460px circle at 50% 44%, rgba(34, 211, 238, 0.11) 0%, transparent 70%)',
                'radial-gradient(360px circle at 54% 56%, rgba(255, 107, 43, 0.08) 0%, transparent 72%)',
              ].join(', '),
            }}
          />

          <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
            {/* 1. Technical Brand Mark / Icon with cyan & orange highlight */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.38, ease: EASE_OUT }}
              className="relative flex h-14 w-14 items-center justify-center border border-border-cyan bg-surface/90 shadow-[0_0_28px_rgba(34,211,238,0.16)]"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-2 w-2 border-t border-l border-cyan"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 h-2 w-2 border-b border-r border-accent"
              />
              <Cpu className="h-6 w-6 text-cyan" strokeWidth={1.6} aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgba(255,107,43,0.9)]"
              />
            </motion.div>

            {/* 2. Masked Brand Title Reveal */}
            <div className="mt-6 space-y-1">
              <div className="overflow-hidden py-0.5">
                <motion.p
                  initial={{ opacity: 0, y: '100%' }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.44, delay: 0.08, ease: EASE_OUT }}
                  className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-ink sm:text-3xl"
                >
                  TECHNOCRATS
                </motion.p>
              </div>

              <div className="overflow-hidden py-0.5">
                <motion.p
                  initial={{ opacity: 0, y: '100%' }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.44, delay: 0.16, ease: EASE_OUT }}
                  className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-cyan sm:text-base"
                >
                  INNOVATION CHALLENGE
                </motion.p>
              </div>
            </div>

            {/* 3. Main Edition Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.28, ease: EASE_OUT }}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/85 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.24em] text-ink"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>TIC 2K27</span>
            </motion.div>

            {/* 4. Thin Animated Technical Progress Line */}
            <div className="mt-6 h-px w-full max-w-[240px] overflow-hidden bg-border">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.0, delay: 0.12, ease: EASE_OUT }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-gradient-to-r from-cyan via-cyan-bright to-accent will-change-transform"
              />
            </div>

            {/* 5. Technical Status Label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.36, delay: 0.34, ease: EASE_OUT }}
              className="mt-3.5 font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted"
            >
              INITIALIZING EXPERIENCE...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
