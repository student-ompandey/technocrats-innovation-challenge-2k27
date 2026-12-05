import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { FINAL_CTA_DATA } from '../../data/archiveData';
import { RevealSection } from '../ui';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * FinalCtaSection
 * Warm stone editorial closing banner with smooth card reveal and tactile pill CTA.
 */
export function FinalCtaSection() {
  const shouldReduceMotion = useReducedMotion();
  const [clicked, setClicked] = useState(false);

  return (
    <RevealSection
      id="next-edition"
      className="border-t border-border py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, ease: EASE_OUT }}
          className="rounded-3xl border border-border bg-surface-soft/75 px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-surface px-3.5 py-1 text-xs font-medium text-accent">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {FINAL_CTA_DATA.eyebrow}
          </span>

          <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {FINAL_CTA_DATA.heading}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
            {FINAL_CTA_DATA.supportingText}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <motion.button
              type="button"
              onClick={() => setClicked(true)}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white shadow-xs transition-colors duration-200 hover:bg-accent"
            >
              {FINAL_CTA_DATA.ctaLabel}
            </motion.button>

            <p
              className={[
                'inline-flex items-center gap-1.5 text-xs transition-colors duration-200',
                clicked ? 'font-medium text-accent' : 'text-ink-subtle',
              ].join(' ')}
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              {FINAL_CTA_DATA.ctaNote}
            </p>
          </div>
        </motion.div>
      </div>
    </RevealSection>
  );
}
