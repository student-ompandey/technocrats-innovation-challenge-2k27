import { motion, useReducedMotion } from 'framer-motion';
import { TESTIMONIALS_ARCHIVE } from '../../data/testimonialsData';
import {
  AnimatedText,
  RevealSection,
  TechnicalLabel,
  TestimonialCard,
} from '../ui';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * TestimonialsSection (Section 07 — PARTICIPANT VOICES)
 * Compact editorial feedback grid designed as a lighter visual cadence
 * between Sponsors and the Event Timeline:
 * Desktop: 3 compact cards in row 1, remaining 2 centered in row 2.
 * Mobile: compact single-column vertical stack with zero horizontal overflow.
 */
export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <RevealSection
      id="testimonials"
      className="relative overflow-x-clip border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        {/* Compact Section Header */}
        <div className="space-y-4">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: EASE_OUT }
            }
          >
            <TechnicalLabel code={TESTIMONIALS_ARCHIVE.index} variant="cyan">
              {TESTIMONIALS_ARCHIVE.kicker}
            </TechnicalLabel>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <AnimatedText
                as="h2"
                delay={0.08}
                stagger={0.08}
                lines={TESTIMONIALS_ARCHIVE.headingLines.map((text, idx) => ({
                  text,
                  className: idx === 1 ? 'text-cyan' : 'text-ink',
                }))}
                className="font-display text-[clamp(1.85rem,5.5vw,3.35rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em]"
              />
            </div>

            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.55, delay: 0.22, ease: EASE_OUT }
              }
              className="lg:col-span-5"
            >
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                {TESTIMONIALS_ARCHIVE.subtitle}
              </p>
            </motion.div>
          </div>

          {/* Subtle horizontal hairline divider */}
          <div className="relative h-px w-full overflow-hidden bg-border">
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.8, delay: 0.12, ease: EASE_OUT }
              }
              style={{ transformOrigin: '0% 50%' }}
              className="h-px w-full bg-gradient-to-r from-cyan/70 via-accent/45 to-transparent"
            />
          </div>
        </div>

        {/* 3 + 2 Compact Desktop Grid / Vertical Stack on Mobile */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {TESTIMONIALS_ARCHIVE.items.map((item, idx) => {
            const positionClass =
              idx === 3
                ? 'lg:col-span-2 lg:col-start-2'
                : idx === 4
                  ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.5rem)] lg:col-span-2 lg:mx-0 lg:max-w-none'
                  : 'lg:col-span-2';

            return (
              <TestimonialCard
                key={item.id}
                item={item}
                index={idx}
                className={positionClass}
              />
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
