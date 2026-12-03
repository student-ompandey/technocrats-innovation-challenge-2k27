import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HERO_DATA } from '../../data/heroData';
import { MagneticButton, TechNetwork } from '../ui';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

/**
 * Hero
 * Asymmetric editorial opening combining staggered display typography,
 * multi-speed scroll parallax, and the interactive TechNetwork visual system.
 */
export function Hero() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Differential scroll speeds across background grid, typography, and TechNetwork
  const bgGridScrollY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const textScrollY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);
  const networkScrollY = useTransform(scrollYProgress, [0, 1], [0, 58]);
  const networkScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  const timing = (delay = 0, duration = 0.68) =>
    shouldReduceMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CINEMATIC };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-20 lg:pb-14"
    >
      {/* 1. Background grid & soft ambient horizon fade (moves slowest on scroll) */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={timing(0, 0.9)}
        style={shouldReduceMotion ? undefined : { y: bgGridScrollY }}
        className="pointer-events-none absolute inset-0 -z-10 will-change-transform"
      >
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.6, 0.9, 0.6] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 10, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 54% at 74% 48%, rgba(34, 211, 238, 0.1) 0%, rgba(139, 92, 246, 0.06) 44%, transparent 74%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background: 'linear-gradient(to top, #050505 0%, transparent 100%)',
          }}
        />
      </motion.div>

      <div className="mx-auto grid w-full max-w-[90rem] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* LEFT: Editorial Typography Column */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: textScrollY, opacity: textOpacity }
          }
          className="relative z-10 lg:col-span-7 will-change-transform"
        >
          {/* 2. Metadata Label & PAST EDITION • 2K26 Badge */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px]">
            <motion.span
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={timing(0.14, 0.5)}
              className="flex items-center gap-2 text-ink-muted"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {HERO_DATA.topLabel}
            </motion.span>

            <motion.span
              aria-hidden="true"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={timing(0.2, 0.4)}
              className="text-border-strong"
            >
              /
            </motion.span>

            <motion.span
              initial={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.94 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={timing(0.22, 0.5)}
              className="rounded-full border border-border-cyan bg-cyan-dim px-3 py-1 text-[10px] text-cyan"
            >
              {HERO_DATA.editionBadge}
            </motion.span>
          </div>

          {/* 3 & 4. Word-by-Word Masked Headline + Staggered Editorial Offset */}
          <div className="relative mt-6 overflow-hidden sm:mt-8">
            {!shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ x: '-35%', opacity: 0 }}
                animate={{ x: '115%', opacity: [0, 0.25, 0] }}
                transition={{
                  duration: 1.0,
                  delay: 0.54,
                  ease: EASE_CINEMATIC,
                }}
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-bright/25 to-transparent blur-sm"
              />
            )}

            <h1
              id="hero-title"
              className="font-display text-[clamp(2.15rem,10.2vw,3.85rem)] font-bold uppercase leading-[0.91] tracking-[-0.035em] sm:text-[clamp(3.75rem,8.6vw,5.4rem)] lg:text-[clamp(4.65rem,6.6vw,7.25rem)]"
            >
              {HERO_DATA.headlineLines.map((line, index) => {
                const lineInitial = shouldReduceMotion
                  ? { opacity: 1, y: 0, x: 0 }
                  : line.motionType === 'slide'
                  ? { opacity: 0, y: 28, x: -14 }
                  : { opacity: 0, y: '100%', x: 0 };

                return (
                  <span
                    key={line.id || line.text}
                    className={[
                      'block overflow-hidden py-0.5',
                      line.offsetClass || '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <motion.span
                      initial={lineInitial}
                      animate={{ opacity: 1, y: 0, x: 0 }}
                      transition={timing(0.28 + index * 0.12, 0.7)}
                      className={[
                        'block',
                        line.tone === 'cyan' ? 'text-cyan' : 'text-ink',
                      ].join(' ')}
                    >
                      {line.tone === 'cyan' && !shouldReduceMotion ? (
                        <motion.span
                          initial={{
                            textShadow: '0 0 0px rgba(34,211,238,0)',
                          }}
                          animate={{
                            textShadow: [
                              '0 0 10px rgba(34,211,238,0.14)',
                              '0 0 22px rgba(34,211,238,0.32)',
                              '0 0 10px rgba(34,211,238,0.14)',
                            ],
                          }}
                          transition={{
                            duration: 4.5,
                            delay: 0.45,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="inline-block"
                        >
                          {line.text}
                        </motion.span>
                      ) : (
                        line.text
                      )}
                    </motion.span>
                  </span>
                );
              })}
            </h1>
          </div>

          {/* 5. Supporting Paragraph (soft blur-to-sharp after heading) */}
          <motion.p
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16, filter: 'blur(6px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={timing(0.68, 0.62)}
            className="mt-5 max-w-xl text-sm leading-relaxed text-ink-muted sm:mt-7 sm:text-lg"
          >
            {HERO_DATA.subtitle}
          </motion.p>

          {/* Compact Decorative UI & Verified Event Metadata */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={timing(0.76, 0.5)}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle sm:text-[11px]"
          >
            <span className="text-ink/85">{HERO_DATA.visualMeta.duration}</span>
            <span aria-hidden="true">/</span>
            <span>{HERO_DATA.visualMeta.dates}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              /
            </span>
            <span className="hidden sm:inline text-accent">
              {HERO_DATA.visualMeta.format}
            </span>
          </motion.div>

          {/* 6. CTA + 2K27 Coming Soon Pairing */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    type: 'spring',
                    stiffness: 200,
                    damping: 22,
                    delay: 0.84,
                  }
            }
            className="mt-8 flex flex-wrap items-center gap-4 sm:mt-9"
          >
            <MagneticButton
              href={HERO_DATA.ctaHref}
              variant="cyan"
              size="lg"
              icon={ArrowDown}
            >
              {HERO_DATA.ctaLabel}
            </MagneticButton>

            <a
              href="#next-edition"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/70 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted transition-all duration-300 ease-out md:hover:-translate-y-0.5 md:hover:border-border-accent md:hover:text-ink md:hover:shadow-[0_8px_24px_-8px_rgba(255,107,43,0.22)] active:scale-[0.98] sm:text-[11px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {HERO_DATA.comingSoonTag}
            </a>
          </motion.div>
        </motion.div>

        {/* 7 & 8. RIGHT: Multi-Layered Technology Network Visual */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: networkScrollY, scale: networkScale }
          }
          className="relative z-10 lg:col-span-5 will-change-transform"
        >
          <TechNetwork delay={0.36} />
        </motion.div>
      </div>
    </section>
  );
}
