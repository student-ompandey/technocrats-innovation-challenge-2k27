import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HERO_DATA } from '../../data/heroData';
import { MagneticButton, TechNetwork } from '../ui';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

/**
 * Hero
 * Cinematic editorial opening pairing line-by-line typography reveal with the
 * interactive TechNetwork innovation system.
 */
export function Hero() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const visualX = useSpring(pointerX, { stiffness: 75, damping: 22, mass: 0.5 });
  const visualY = useSpring(pointerY, { stiffness: 75, damping: 22, mass: 0.5 });

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width - 0.5) * -14);
    pointerY.set(((e.clientY - rect.top) / rect.height - 0.5) * -10);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const networkScrollY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const textScrollY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);

  const timing = (delay = 0, duration = 0.68) =>
    shouldReduceMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_CINEMATIC };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-20 lg:pb-12"
    >
      {/* 1. Background grid & slow ambient horizon fade */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={timing(0, 0.9)}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.65, 0.95, 0.65] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 10, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 55% at 74% 48%, rgba(34, 211, 238, 0.1) 0%, rgba(139, 92, 246, 0.065) 42%, transparent 74%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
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
          {/* 2 & 3. Technical Top Label + PAST EDITION • 2K26 Badge */}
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
                  : { opacity: 0, scale: 0.92 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={timing(0.24, 0.5)}
              className="rounded-full border border-border-cyan bg-cyan-dim px-3 py-1 text-[10px] text-cyan"
            >
              {HERO_DATA.editionBadge}
            </motion.span>
          </div>

          {/* 4 & 5. Line-by-line Headline + One-Time Light Sweep + Cyan Pulse */}
          <div className="relative mt-6 overflow-hidden sm:mt-8">
            {!shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ x: '-35%', opacity: 0 }}
                animate={{ x: '115%', opacity: [0, 0.28, 0] }}
                transition={{
                  duration: 1.0,
                  delay: 0.56,
                  ease: EASE_CINEMATIC,
                }}
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-bright/25 to-transparent blur-sm"
              />
            )}

            <h1
              id="hero-title"
              className="font-display text-[clamp(2.15rem,10.5vw,3.9rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] sm:text-[clamp(3.75rem,8.8vw,5.4rem)] lg:text-[clamp(4.6rem,6.5vw,7.1rem)]"
            >
              {HERO_DATA.headlineLines.map((line, index) => {
                const lineInitial = shouldReduceMotion
                  ? { opacity: 1, y: 0, x: 0 }
                  : line.motionType === 'slide'
                  ? { opacity: 0, y: 26, x: -16 }
                  : { opacity: 0, y: 30, x: 0 };

                return (
                  <span key={line.id || line.text} className="block overflow-hidden py-0.5">
                    <motion.span
                      initial={lineInitial}
                      animate={{ opacity: 1, y: 0, x: 0 }}
                      transition={timing(0.3 + index * 0.12, 0.68)}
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
                              '0 0 10px rgba(34,211,238,0.16)',
                              '0 0 22px rgba(34,211,238,0.34)',
                              '0 0 10px rgba(34,211,238,0.16)',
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

          {/* 6. Supporting Paragraph (soft blur-to-sharp after headline finishes) */}
          <motion.p
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16, filter: 'blur(6px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={timing(0.76, 0.65)}
            className="mt-5 max-w-xl text-sm leading-relaxed text-ink-muted sm:mt-7 sm:text-lg"
          >
            {HERO_DATA.subtitle}
          </motion.p>

          {/* Compact Verified Metadata Strip */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={timing(0.84, 0.5)}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle sm:text-[11px]"
          >
            <span className="text-ink/85">{HERO_DATA.visualMeta.duration}</span>
            <span aria-hidden="true">/</span>
            <span>{HERO_DATA.visualMeta.format}</span>
            <span aria-hidden="true">/</span>
            <span className="text-accent">{HERO_DATA.visualMeta.dates}</span>
          </motion.div>

          {/* 7. Spring-Animated Magnetic CTA */}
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
                    delay: 0.92,
                  }
            }
            className="mt-8 sm:mt-9"
          >
            <MagneticButton
              href={HERO_DATA.ctaHref}
              variant="cyan"
              size="lg"
              icon={ArrowDown}
            >
              {HERO_DATA.ctaLabel}
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* RIGHT: Live Coding & Innovation Network Visual */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  x: visualX,
                  y: visualY,
                }
          }
          className="relative z-10 lg:col-span-5 will-change-transform"
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { y: networkScrollY }}
            className="will-change-transform"
          >
            <TechNetwork delay={0.38} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
