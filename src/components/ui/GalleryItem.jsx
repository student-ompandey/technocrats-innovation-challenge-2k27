import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { GalleryVisual } from './GalleryVisual';

const EASE_OUT = [0.22, 1, 0.36, 1];

function OuterParallax({ targetRef, offset, className = '', children }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const outerY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <motion.div
      style={{ y: outerY }}
      className={['will-change-transform', className].filter(Boolean).join(' ')}
    >
      {children}
    </motion.div>
  );
}

/**
 * GalleryItem
 * Editorial photograph unit with alternating directional reveal, subtle
 * inter-item scroll parallax (desktop), and choreographed metadata sequence:
 * Image Reveal -> Image Settles -> ARCHIVE_XX -> Drawing Rule -> TIC // 2K26.
 */
export function GalleryItem({
  item,
  delay = 0,
  parallaxOffset = 0,
  internalParallax = 18,
  mobileParallax = 8,
  className = '',
}) {
  const itemRef = useRef(null);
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

  const direction = item.direction || 'up';
  const entryInitial = shouldReduceMotion
    ? { opacity: 1, x: 0, y: 0 }
    : isMobile
    ? { opacity: 0, x: 0, y: 24 }
    : direction === 'right'
    ? { opacity: 0, x: 24, y: 18 }
    : direction === 'left'
    ? { opacity: 0, x: -24, y: 18 }
    : { opacity: 0, x: 0, y: 32 };

  const useOuterParallax = !shouldReduceMotion && !isMobile && parallaxOffset !== 0;

  const figureContent = (
    <motion.figure
      ref={itemRef}
      initial={entryInitial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.78, delay, ease: EASE_OUT }
      }
      data-cursor="interactive"
      className={[
        'group relative will-change-transform',
        !useOuterParallax ? className : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <GalleryVisual
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        aspectClass={item.aspectClass}
        objectPosition={item.objectPosition}
        direction={direction}
        parallaxStrength={internalParallax}
        mobileParallax={mobileParallax}
        delay={delay}
      />

      {/* Choreographed Archive Metadata Strip */}
      <figcaption className="mt-3.5 flex items-center gap-4 pb-1 font-mono text-[10px] uppercase tracking-[0.2em]">
        <motion.span
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.45, delay: delay + 0.28, ease: EASE_OUT }
          }
          className="flex shrink-0 items-center gap-2 text-ink-muted transition-colors duration-300 md:group-hover:text-cyan"
        >
          <span
            className="h-1 w-1 rounded-full bg-cyan transition-colors duration-300 md:group-hover:bg-accent"
            aria-hidden="true"
          />
          {item.code}
        </motion.span>

        {/* Drawing rule between left and right metadata */}
        <span
          aria-hidden="true"
          className="relative h-px flex-1 overflow-hidden bg-border/50"
        >
          <motion.span
            initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.55, delay: delay + 0.36, ease: EASE_OUT }
            }
            style={{ transformOrigin: '0% 50%' }}
            className="block h-full w-full bg-gradient-to-r from-cyan/45 via-border-strong to-transparent transition-colors duration-300 md:group-hover:from-cyan"
          />
        </span>

        <motion.span
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.45, delay: delay + 0.44, ease: EASE_OUT }
          }
          className="shrink-0 text-ink-subtle transition-colors duration-300 md:group-hover:text-accent"
        >
          {item.tag}
        </motion.span>
      </figcaption>
    </motion.figure>
  );

  if (useOuterParallax) {
    return (
      <OuterParallax targetRef={itemRef} offset={parallaxOffset} className={className}>
        {figureContent}
      </OuterParallax>
    );
  }

  return figureContent;
}
