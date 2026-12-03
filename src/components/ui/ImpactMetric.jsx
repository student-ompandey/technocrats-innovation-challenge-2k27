import { motion, useReducedMotion } from 'framer-motion';
import { StatCounter } from './StatCounter';

const TONE_ACCENT = {
  cyan: {
    bar: 'bg-cyan',
    text: 'text-cyan',
  },
  violet: {
    bar: 'bg-violet',
    text: 'text-violet-bright',
  },
  accent: {
    bar: 'bg-accent',
    text: 'text-accent',
  },
};

/**
 * ImpactMetric
 * Editorial data-rail metric cell with measurement tick, animated underline,
 * and count-once StatCounter.
 */
export function ImpactMetric({ metric, index = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const tone = TONE_ACCENT[metric.tone] || TONE_ACCENT.cyan;

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }
      }
      className="group relative border-l border-border pl-5 transition-all duration-300 ease-out md:hover:-translate-y-0.5 md:hover:border-cyan/60 sm:pl-6"
    >
      {/* Measurement tick on the vertical rail */}
      <span
        aria-hidden="true"
        className={`absolute top-1.5 -left-[2.5px] h-1 w-1 rounded-full transition-transform duration-300 md:group-hover:scale-150 ${tone.bar}`}
      />

      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
        {metric.label}
      </p>

      <div className="mt-2 font-display text-4xl font-bold leading-none tracking-tight text-ink sm:text-5xl">
        <StatCounter
          value={metric.value}
          prefix={metric.prefix || ''}
          suffix={metric.suffix || ''}
          format={metric.format || 'default'}
          accentClass={tone.text}
        />
      </div>

      {metric.detail && (
        <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
          {metric.detail}
        </p>
      )}
    </motion.div>
  );
}
