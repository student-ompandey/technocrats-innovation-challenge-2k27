import { motion, useReducedMotion } from 'framer-motion';
import { Quote } from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * TestimonialCard
 * Compact white editorial feedback card with staggered entrance and subtle hover lift.
 */
export function TestimonialCard({ item, index = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.blockquote
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.42, delay: index * 0.07, ease: EASE_OUT }
      }
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-[0_14px_30px_-18px_rgba(18,19,22,0.14)]"
    >
      <span
        aria-hidden="true"
        className="absolute top-0 right-0 left-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
      />

      <div className="space-y-4">
        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent transition-transform duration-200 group-hover:scale-105"
        >
          <Quote className="h-4 w-4" strokeWidth={1.75} />
        </span>

        <p className="text-sm leading-relaxed text-ink sm:text-[15px]">
          “{item.quote}”
        </p>
      </div>

      <footer className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
        <div>
          <p className="font-display text-sm font-semibold text-ink">
            {item.name}
          </p>
          <p className="text-xs text-ink-subtle">
            {item.designation || item.statusLabel}
          </p>
        </div>
      </footer>
    </motion.blockquote>
  );
}
