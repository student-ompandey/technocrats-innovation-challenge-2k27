import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

const CLIP_INITIAL = {
  up: 'inset(12% 0% 12% 0%)',
  right: 'inset(0% 0% 0% 12%)',
  left: 'inset(0% 12% 0% 0%)',
};

function GalleryParallaxTrack({ targetRef, range, children }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return (
    <motion.div
      style={{ y: imageY }}
      className="h-[112%] w-full -mt-[6%] will-change-transform"
    >
      {children}
    </motion.div>
  );
}

/**
 * GalleryVisual
 * Cinematic photograph frame with directional clip-mask reveal, scale settle
 * (1.06 -> 1 on desktop, 1.04 -> 1 on mobile), GPU-composited scroll parallax,
 * lazy loading with explicit dimensions, and restrained desktop hover zoom.
 */
export function GalleryVisual({
  src,
  alt,
  width,
  height,
  aspectClass = 'aspect-[16/10]',
  objectPosition = 'object-center',
  direction = 'up',
  parallaxStrength = 18,
  mobileParallax = 8,
  delay = 0,
}) {
  const frameRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1023px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const activeRange = isMobile ? mobileParallax : parallaxStrength;
  const initialClip = isMobile
    ? CLIP_INITIAL.up
    : CLIP_INITIAL[direction] || CLIP_INITIAL.up;
  const initialScale = isMobile ? 1.04 : 1.06;

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || isMobile || e.pointerType === 'touch') return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--my', `${py.toFixed(1)}%`);
  };

  const innerPhoto = (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1, scale: 1 }
          : { opacity: 0, scale: initialScale }
      }
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.95, delay: delay + 0.05, ease: EASE_OUT }
      }
      className="h-full w-full will-change-transform"
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={[
          'h-full w-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.035]',
          objectPosition,
        ].join(' ')}
      />
    </motion.div>
  );

  return (
    <motion.div
      ref={frameRef}
      onPointerMove={!isMobile ? handlePointerMove : undefined}
      whileHover={!shouldReduceMotion && !isMobile ? { y: -3 } : undefined}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, clipPath: initialClip }
      }
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.16 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.88, delay, ease: EASE_OUT }
      }
      className={[
        'interactive-surface relative overflow-hidden border border-border bg-surface transition-colors duration-500 md:group-hover:border-border-cyan',
        aspectClass,
      ].join(' ')}
    >
      {!isMobile && (
        <>
          <span aria-hidden="true" className="interactive-surface-glow z-20" />
          <span aria-hidden="true" className="interactive-surface-border z-20" />
          <span aria-hidden="true" className="interactive-surface-shine z-20" />
        </>
      )}

      {/* Subtle architectural corner markers on desktop hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20 h-2.5 w-2.5 border-t border-l border-cyan/0 transition-colors duration-500 md:group-hover:border-cyan"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 z-20 h-2.5 w-2.5 border-b border-r border-accent/0 transition-colors duration-500 md:group-hover:border-accent"
      />

      {!shouldReduceMotion && activeRange > 0 ? (
        <GalleryParallaxTrack targetRef={frameRef} range={activeRange}>
          {innerPhoto}
        </GalleryParallaxTrack>
      ) : (
        <div className="h-full w-full">{innerPhoto}</div>
      )}

      {/* Subtle atmospheric overlay (replaces expensive CSS image filter passes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/75 via-bg/10 to-bg/25 opacity-70 transition-opacity duration-500 md:group-hover:opacity-45"
      />
    </motion.div>
  );
}
