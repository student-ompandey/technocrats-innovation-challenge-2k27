import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { InteractiveSurface } from './InteractiveSurface';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * SponsorSpotlight
 * Featured showcase for the Title Sponsor.
 * - Renders official logo (with eager load, fixed slot dimensions, and error fallback)
 *   or verified sponsor name when provided.
 * - Falls back to a compact, high-clarity reserved placeholder when no official
 *   sponsor logo/name is available, avoiding oversized empty blank areas.
 */
export function SponsorSpotlight({ sponsor }) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1023px)').matches : false
  );

  useEffect(() => {
    setImgFailed(false);
    setImgLoaded(false);
  }, [sponsor.logo]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [8, -8]);

  const showLogo = Boolean(sponsor.logo && !imgFailed);
  const showName = !showLogo && Boolean(sponsor.name);
  const isReserved = !showLogo && !showName;

  const timing = (delay = 0, duration = 0.55) =>
    shouldReduceMotion ? { duration: 0 } : { duration, delay, ease: EASE_OUT };

  return (
    <motion.div
      ref={containerRef}
      style={shouldReduceMotion || isMobile ? undefined : { y: parallaxY }}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={timing(0, 0.6)}
      className="relative"
    >
      <InteractiveSurface
        tilt={1.6}
        lift={-2}
        glowColor="rgba(34, 211, 238, 0.14)"
        data-cursor="interactive"
        className={[
          'group relative border border-border-strong/80 bg-surface/90 md:hover:border-border-cyan',
          isReserved ? 'p-4 sm:p-6 lg:p-7' : 'p-5 sm:p-8 lg:p-9',
        ].join(' ')}
      >
        {/* Subtle internal grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.06) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />

        {/* Animated top & bottom accent technical border lines */}
        <motion.span
          aria-hidden="true"
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={timing(0.1, 0.75)}
          style={{ transformOrigin: '0% 50%' }}
          className="pointer-events-none absolute top-0 left-0 h-px w-full bg-gradient-to-r from-cyan/80 via-accent/60 to-transparent"
        />
        <motion.span
          aria-hidden="true"
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={timing(0.16, 0.75)}
          style={{ transformOrigin: '100% 50%' }}
          className="pointer-events-none absolute right-0 bottom-0 h-px w-full bg-gradient-to-l from-cyan/50 via-white/15 to-transparent"
        />

        {/* Precision corner ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-cyan/75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2 border-white/25 transition-colors duration-300 group-hover:border-accent/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-white/25 transition-colors duration-300 group-hover:border-cyan/70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 border-cyan/55"
        />

        <div
          className={[
            'relative z-10 flex flex-col justify-between',
            isReserved ? 'gap-4 sm:gap-5' : 'gap-6 sm:gap-8',
          ].join(' ')}
        >
          {/* 1. Header Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 border border-border-cyan bg-cyan-dim px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-cyan">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-cyan"
                />
                {sponsor.tierLabel}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">
                [{sponsor.category}]
              </span>
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {sponsor.secondaryLabel}
            </span>
          </div>

          {/* 2. Featured Logo / Wordmark or Compact Reserved Placeholder */}
          <div
            className={[
              'relative flex flex-col items-center justify-center border border-dashed border-white/20 bg-bg/70 text-center transition-colors duration-300 md:group-hover:border-cyan/45',
              isReserved
                ? 'min-h-[88px] px-4 py-5 sm:min-h-[104px] sm:px-6 sm:py-6'
                : 'min-h-[120px] px-5 py-7 sm:min-h-[152px] sm:px-8 sm:py-8',
            ].join(' ')}
          >
            {/* Inner corner calibration marks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-2 h-1.5 w-1.5 border-t border-l border-white/30"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-2 h-1.5 w-1.5 border-t border-r border-white/30"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-2 h-1.5 w-1.5 border-b border-l border-white/30"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 bottom-2 h-1.5 w-1.5 border-r border-b border-white/30"
            />

            {showLogo ? (
              <div className="relative flex h-20 w-full items-center justify-center sm:h-24">
                {!imgLoaded && (
                  <span
                    aria-hidden="true"
                    className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle"
                  >
                    LOADING PARTNER MARK...
                  </span>
                )}
                <img
                  src={sponsor.logo}
                  alt={sponsor.name || sponsor.tierLabel}
                  loading="eager"
                  decoding="async"
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgFailed(true)}
                  className={[
                    'max-h-20 w-auto max-w-full object-contain transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.04] sm:max-h-24',
                    imgLoaded ? 'opacity-100' : 'opacity-0',
                  ].join(' ')}
                />
              </div>
            ) : showName ? (
              <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.03] sm:text-4xl lg:text-5xl">
                {sponsor.name}
              </h3>
            ) : (
              <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                <p className="font-display text-base font-semibold uppercase tracking-[0.1em] text-ink/85 sm:text-xl">
                  RESERVED LOGO SLOT
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  {sponsor.reservedStatus}
                </span>
              </div>
            )}
          </div>

          {/* 3. Footer Metadata Rail */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
            <span>{sponsor.secondaryLabel}</span>
            <span className="text-ink-muted">{sponsor.editionLabel}</span>
          </div>
        </div>
      </InteractiveSurface>
    </motion.div>
  );
}
