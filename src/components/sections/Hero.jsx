import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_DATA } from '../../data/heroData';

const EASE_OUT = [0.22, 1, 0.36, 1];
const HEADLINE_LINES = ['TECHNOCRATS', 'INNOVATION', 'CHALLENGE.'];

function DesktopHeroParallax({ targetRef, children }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 20]);
  return (
    <motion.div style={{ y }} className="will-change-transform">
      {children}
    </motion.div>
  );
}

/**
 * Hero
 * Warm-ivory editorial opening featuring masked typography reveal, staggered metadata/CTAs,
 * full-resolution original event photograph (1920x1080), subtle pointer-based image parallax,
 * and a refined floating event context badge.
 */
export function Hero({ onOpenGallery }) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Subtle pointer-based parallax (desktop fine pointer only)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 22, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 22, mass: 0.5 });
  const badgeX = useTransform(springX, (v) => v * -0.75);
  const badgeY = useTransform(springY, (v) => v * -0.75);

  const handlePhotoPointerMove = (e) => {
    if (shouldReduceMotion || !isDesktop || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 10);
    rawY.set(ny * 8);
  };

  const handlePhotoPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const photoCard = (
    <motion.div
      onPointerMove={handlePhotoPointerMove}
      onPointerLeave={handlePhotoPointerLeave}
      style={shouldReduceMotion || !isDesktop ? undefined : { x: springX, y: springY }}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion ? { duration: 0 } : { duration: 0.65, delay: 0.14, ease: EASE_OUT }
      }
      className="group relative"
    >
      <motion.div
        initial={
          shouldReduceMotion
            ? { clipPath: 'inset(0% 0% 0% 0%)' }
            : { clipPath: 'inset(7% 0% 7% 0%)' }
        }
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={
          shouldReduceMotion ? { duration: 0 } : { duration: 0.78, delay: 0.14, ease: EASE_OUT }
        }
        className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_22px_54px_-24px_rgba(18,19,22,0.18)] transition-shadow duration-300 group-hover:shadow-[0_28px_60px_-24px_rgba(18,19,22,0.24)]"
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-surface-soft">
          <img
            src={HERO_DATA.heroImage.src}
            srcSet={HERO_DATA.heroImage.srcSet}
            sizes={HERO_DATA.heroImage.sizes}
            alt={HERO_DATA.heroImage.alt}
            width={HERO_DATA.heroImage.width}
            height={HERO_DATA.heroImage.height}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-[center_35%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border bg-surface px-5 py-3.5 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-2 font-medium text-ink">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125"
            />
            {HERO_DATA.heroImage.caption}
          </span>
          <span className="rounded-full bg-surface-soft px-2.5 py-0.5 text-[11px] font-medium text-ink-subtle">
            {HERO_DATA.comingSoonTag}
          </span>
        </div>
      </motion.div>

      {/* Refined floating event detail pill connected to TIC 2K26 */}
      <motion.div
        style={shouldReduceMotion || !isDesktop ? undefined : { x: badgeX, y: badgeY }}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion ? { duration: 0 } : { duration: 0.55, delay: 0.42, ease: EASE_OUT }
        }
        className="mt-3 flex items-center gap-3 rounded-xl border border-border bg-surface/95 px-4 py-2.5 shadow-[0_12px_30px_-14px_rgba(18,19,22,0.18)] sm:mt-0 sm:backdrop-blur-sm lg:absolute lg:-bottom-5 lg:-left-5"
      >
        <span className="flex h-2.5 w-2.5 shrink-0 items-center justify-center">
          <span className="h-2 w-2 rounded-full bg-accent" />
        </span>
        <div className="leading-tight">
          <p className="font-display text-xs font-semibold text-ink">
            {HERO_DATA.heroImage.floatingDetail.title}
          </p>
          <p className="text-[11px] text-ink-muted">
            {HERO_DATA.heroImage.floatingDetail.meta}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="border-b border-border bg-bg pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Editorial Column */}
        <div className="space-y-6 lg:col-span-6">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 0.42, ease: EASE_OUT }
            }
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1 text-xs font-medium text-accent">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {HERO_DATA.editionBadge}
            </span>
          </motion.div>

          <h1
            id="hero-title"
            className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]"
          >
            {HEADLINE_LINES.map((line, idx) => (
              <span key={line} className="block overflow-hidden py-0.5">
                <motion.span
                  initial={
                    shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '100%' }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.62, delay: 0.06 + idx * 0.07, ease: EASE_OUT }
                  }
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.24, ease: EASE_OUT }
            }
            className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {HERO_DATA.subtitle}
          </motion.p>

          <div className="relative py-4 sm:max-w-md">
            <motion.span
              aria-hidden="true"
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.65, delay: 0.28, ease: EASE_OUT }
              }
              style={{ transformOrigin: '0% 50%' }}
              className="absolute top-0 right-0 left-0 h-px bg-border"
            />
            <dl className="grid grid-cols-3 gap-4">
              {HERO_DATA.facts.map((fact, idx) => (
                <motion.div
                  key={fact.label}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.4, delay: 0.3 + idx * 0.05, ease: EASE_OUT }
                  }
                >
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-ink-subtle">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-ink sm:text-base">
                    {fact.value}
                  </dd>
                </motion.div>
              ))}
            </dl>
            <motion.span
              aria-hidden="true"
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.65, delay: 0.34, ease: EASE_OUT }
              }
              style={{ transformOrigin: '0% 50%' }}
              className="absolute right-0 bottom-0 left-0 h-px bg-border"
            />
          </div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 0.45, delay: 0.38, ease: EASE_OUT }
            }
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <motion.a
              href={HERO_DATA.primaryCta.href}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-xs transition-colors duration-200 hover:bg-accent-hover hover:shadow-[0_10px_24px_-10px_rgba(232,90,27,0.45)]"
            >
              <span>{HERO_DATA.primaryCta.label}</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              href={HERO_DATA.secondaryCta.href}
              onClick={(e) => {
                if (onOpenGallery) {
                  e.preventDefault();
                  onOpenGallery();
                }
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/35 hover:bg-surface-soft"
            >
              <span>{HERO_DATA.secondaryCta.label}</span>
              <ArrowUpRight
                className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </motion.a>
          </motion.div>
        </div>

        {/* Right Photograph Showcase with Pointer & Scroll Depth */}
        <div className="lg:col-span-6">
          {isDesktop && !shouldReduceMotion ? (
            <DesktopHeroParallax targetRef={sectionRef}>{photoCard}</DesktopHeroParallax>
          ) : (
            photoCard
          )}
        </div>
      </div>
    </section>
  );
}
