import { motion, useReducedMotion } from 'framer-motion';
import { GALLERY_ARCHIVE } from '../../data/galleryData';
import {
  AnimatedText,
  GalleryItem,
  RevealSection,
  TechnicalLabel,
} from '../ui';

const EASE_OUT = [0.22, 1, 0.36, 1];

function ArchivePause({ reduced }) {
  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className="flex items-center gap-4 py-2 sm:py-4"
    >
      <div className="relative h-px flex-1 overflow-hidden bg-border/60">
        <motion.span
          initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={
            reduced ? { duration: 0 } : { duration: 0.85, ease: EASE_OUT }
          }
          style={{ transformOrigin: '0% 50%' }}
          className="block h-full w-full bg-gradient-to-r from-cyan/60 via-cyan/20 to-transparent"
        />
      </div>

      <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.22em] text-ink-subtle sm:text-[10px]">
        VISUAL RECORD // 2K26
      </span>
    </motion.div>
  );
}

/**
 * GallerySection (Section 05 — THE ARCHIVE)
 * Scroll-driven editorial visual archive curated from real TIC 2K26 photographs.
 */
export function GallerySection() {
  const shouldReduceMotion = useReducedMotion();
  const [
    featured,
    offsetLeft,
    offsetRight,
    wideCinema,
    edOne,
    edTwo,
    edThree,
    immersive,
    closing,
  ] = GALLERY_ARCHIVE.items;

  return (
    <RevealSection
      id="gallery"
      className="relative overflow-x-clip border-t border-border py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural grid atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(34,211,238,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        {/* 1. Choreographed Section Intro Reveal */}
        <div className="space-y-5">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.04, ease: EASE_OUT }
            }
          >
            <TechnicalLabel code={GALLERY_ARCHIVE.index} variant="cyan">
              {GALLERY_ARCHIVE.kicker}
            </TechnicalLabel>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <AnimatedText
                as="h2"
                delay={0.14}
                stagger={0.1}
                lines={[
                  { text: '36 HOURS.', className: 'text-ink' },
                  { text: 'ONE CONTINUOUS BUILD.', className: 'text-cyan' },
                ]}
                className="font-display text-[clamp(2.1rem,7.5vw,4.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em]"
              />
            </div>

            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: 0.36, ease: EASE_OUT }
              }
              className="lg:col-span-4"
            >
              <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
                {GALLERY_ARCHIVE.subtitle}
              </p>
            </motion.div>
          </div>

          {/* Drawing horizontal technical rule (0% -> 100%) + occasional subtle pulse */}
          <div className="relative mt-2 h-px w-full overflow-hidden bg-border">
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.95, delay: 0.42, ease: EASE_OUT }
              }
              style={{ transformOrigin: '0% 50%' }}
              className="h-px w-full bg-gradient-to-r from-cyan via-violet/60 to-transparent"
            />
            {!shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ x: ['-20%', '120%'], opacity: [0, 0.7, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  repeatDelay: 5,
                  ease: 'easeInOut',
                }}
                className="absolute top-0 left-0 h-px w-24 bg-gradient-to-r from-transparent via-cyan-bright to-transparent"
              />
            )}
          </div>
        </div>

        {/* Curated Asymmetric Editorial Film Sequence */}
        <div className="mt-12 space-y-12 sm:mt-16 lg:space-y-24">
          {/* Group 1: Large Featured Photograph (-25px -> 25px desktop parallax) */}
          {featured && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <GalleryItem
                item={featured}
                delay={0.04}
                internalParallax={25}
                mobileParallax={10}
                className="lg:col-span-10"
              />
            </div>
          )}

          {/* Group 2: Two Smaller Offset Photographs */}
          {(offsetLeft || offsetRight) && (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-8">
              {offsetLeft && (
                <GalleryItem
                  item={offsetLeft}
                  delay={0.06}
                  parallaxOffset={10}
                  internalParallax={15}
                  mobileParallax={8}
                  className="lg:col-span-5"
                />
              )}
              {offsetRight && (
                <GalleryItem
                  item={offsetRight}
                  delay={0.14}
                  parallaxOffset={-14}
                  internalParallax={15}
                  mobileParallax={8}
                  className="lg:col-span-6 lg:col-start-7 lg:mt-20"
                />
              )}
            </div>
          )}

          <ArchivePause reduced={shouldReduceMotion} />

          {/* Group 3: Wide Cinematic Photograph */}
          {wideCinema && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <GalleryItem
                item={wideCinema}
                delay={0.05}
                internalParallax={15}
                mobileParallax={8}
                className="lg:col-span-11 lg:col-start-2"
              />
            </div>
          )}

          {/* Group 4: Three Editorial Photographs (-10px -> 10px desktop parallax) */}
          {(edOne || edTwo || edThree) && (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-8">
              {edOne && (
                <GalleryItem
                  item={edOne}
                  delay={0.04}
                  parallaxOffset={12}
                  internalParallax={10}
                  mobileParallax={6}
                  className="lg:col-span-4 lg:mt-10"
                />
              )}
              {edTwo && (
                <GalleryItem
                  item={edTwo}
                  delay={0.12}
                  parallaxOffset={-10}
                  internalParallax={10}
                  mobileParallax={6}
                  className="lg:col-span-4"
                />
              )}
              {edThree && (
                <GalleryItem
                  item={edThree}
                  delay={0.2}
                  parallaxOffset={14}
                  internalParallax={10}
                  mobileParallax={6}
                  className="lg:col-span-4 lg:mt-16"
                />
              )}
            </div>
          )}

          <ArchivePause reduced={shouldReduceMotion} />

          {/* Group 5: Large Immersive Photograph (-25px -> 25px desktop parallax) */}
          {immersive && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <GalleryItem
                item={immersive}
                delay={0.05}
                internalParallax={25}
                mobileParallax={10}
                className="lg:col-span-9"
              />
            </div>
          )}

          {/* Group 6: Final Closing Group Moment */}
          {closing && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <GalleryItem
                item={closing}
                delay={0.08}
                internalParallax={15}
                mobileParallax={8}
                className="lg:col-span-8 lg:col-start-5"
              />
            </div>
          )}
        </div>

        {/* Section End Transition toward Sponsors */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: 0.65, ease: EASE_OUT }
          }
          className="mt-16 flex flex-col items-center border-t border-border/70 pt-10 sm:mt-24 sm:pt-12"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan">
            {GALLERY_ARCHIVE.closingMark}
          </span>
          <div
            aria-hidden="true"
            className="mt-5 h-10 w-px bg-gradient-to-b from-cyan/60 via-accent/50 to-transparent"
          />
        </motion.div>
      </div>
    </RevealSection>
  );
}
