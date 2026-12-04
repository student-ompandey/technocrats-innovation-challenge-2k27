import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { InteractiveSurface } from './InteractiveSurface';

const EASE_OUT = [0.22, 1, 0.36, 1];

const ACCENT_MAP = {
  accent: {
    dot: 'bg-accent',
    label: 'text-accent',
    borderHover: 'md:hover:border-border-accent',
    rule: 'from-accent/80 via-cyan/40 to-transparent',
    glow: 'rgba(255, 107, 43, 0.14)',
  },
  cyan: {
    dot: 'bg-cyan',
    label: 'text-cyan',
    borderHover: 'md:hover:border-border-cyan',
    rule: 'from-cyan/80 via-white/25 to-transparent',
    glow: 'rgba(34, 211, 238, 0.14)',
  },
  violet: {
    dot: 'bg-violet-bright',
    label: 'text-violet-bright',
    borderHover: 'md:hover:border-border-violet',
    rule: 'from-violet-bright/80 via-cyan/40 to-transparent',
    glow: 'rgba(139, 92, 246, 0.14)',
  },
};

function DesktopParallaxFrame({ targetRef, offset, className, children }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div style={{ y: parallaxY }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * SponsorCard
 * Editorial showcase card for Gold, Silver, and Tech Support sponsors.
 * Supports official logo images or clean typographic wordmarks with independent
 * tier label reveal, drawing border accents, subtle hover scale, and desktop parallax.
 */
export function SponsorCard({
  sponsor,
  index = 0,
  parallaxOffset = 0,
  className = '',
}) {
  const cardRef = useRef(null);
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

  const useDesktopParallax = !shouldReduceMotion && !isMobile && parallaxOffset !== 0;

  const theme = ACCENT_MAP[sponsor.accent] || ACCENT_MAP.cyan;
  const isGold = sponsor.prominence === 'gold';
  const isSupport = sponsor.prominence === 'support';
  const baseDelay = index * 0.1;

  const timing = (offset = 0, duration = 0.58) =>
    shouldReduceMotion
      ? { duration: 0 }
      : { duration, delay: baseDelay + offset, ease: EASE_OUT };

  const cardSurface = (
    <InteractiveSurface
      tilt={isGold ? 2.4 : 2.8}
      lift={-3}
      glowColor={theme.glow}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={timing(0, 0.65)}
      data-cursor="interactive"
      className={[
        'group relative flex h-full flex-col justify-between border border-border bg-surface/85 p-6 sm:p-7 lg:p-8',
        theme.borderHover,
        'md:hover:bg-surface-elevated/95',
        isGold
          ? 'min-h-[210px] sm:min-h-[240px] lg:min-h-[275px]'
          : isSupport
            ? 'min-h-[185px] sm:min-h-[200px] lg:min-h-[215px]'
            : 'min-h-[200px] sm:min-h-[225px] lg:min-h-[275px]',
      ].join(' ')}
    >
        {/* Drawing top technical border accent */}
        <motion.span
          aria-hidden="true"
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={timing(0.14, 0.75)}
          style={{ transformOrigin: '0% 50%' }}
          className={`pointer-events-none absolute top-0 left-0 h-px w-full bg-gradient-to-r ${theme.rule}`}
        />

        {/* Independent Tier Label Reveal */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={timing(0.16, 0.5)}
            className="flex items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${theme.dot}`}
            />
            <span
              className={`font-mono text-[11px] font-medium uppercase tracking-[0.22em] ${theme.label}`}
            >
              {sponsor.tierLabel}
            </span>
          </motion.div>

          <motion.span
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={timing(0.24, 0.45)}
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle transition-colors duration-300 group-hover:text-ink-muted"
          >
            {sponsor.index}
          </motion.span>
        </div>

        {/* Center Wordmark / Logo Slot */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={timing(0.22, 0.58)}
          className={[
            'relative z-10 my-6 flex items-center py-2',
            isSupport ? 'lg:justify-between' : 'justify-start',
          ].join(' ')}
        >
          {sponsor.logo ? (
            <img
              src={sponsor.logo}
              alt={sponsor.name}
              loading="lazy"
              className="max-h-14 w-auto object-contain opacity-85 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.04] md:group-hover:opacity-100 sm:max-h-16"
            />
          ) : (
            <h3
              className={[
                'font-display font-bold leading-[1.05] tracking-[-0.025em] text-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left md:group-hover:scale-[1.035]',
                isGold
                  ? 'text-[1.85rem] sm:text-4xl lg:text-[2.65rem]'
                  : isSupport
                    ? 'text-[1.6rem] sm:text-3xl lg:text-[2.15rem]'
                    : 'text-[1.65rem] sm:text-[2rem] lg:text-[2.25rem]',
              ].join(' ')}
            >
              {sponsor.name}
            </h3>
          )}
        </motion.div>

        {/* Bottom Drawing Hairline & Hover Accent */}
        <div className="relative z-10 space-y-3">
          <div className="relative h-px w-full overflow-hidden bg-border/80">
            <motion.span
              aria-hidden="true"
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={timing(0.28, 0.7)}
              style={{ transformOrigin: '0% 50%' }}
              className={`block h-px w-full bg-gradient-to-r ${theme.rule}`}
            />
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
            <span>{sponsor.tierLabel}</span>
            <span className="transition-colors duration-300 group-hover:text-ink-muted">
              TIC // 2K26
            </span>
          </div>
        </div>
      </InteractiveSurface>
  );

  if (useDesktopParallax) {
    return (
      <div ref={cardRef} className={className}>
        <DesktopParallaxFrame targetRef={cardRef} offset={parallaxOffset} className="h-full">
          {cardSurface}
        </DesktopParallaxFrame>
      </div>
    );
  }

  return <div ref={cardRef} className={className}>{cardSurface}</div>;
}
