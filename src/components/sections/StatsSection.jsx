import { motion, useReducedMotion } from 'framer-motion';
import { STATS_DATA } from '../../data/archiveData';
import { RevealSection, SectionHeading, StatCounter } from '../ui';

/**
 * StatsSection (Section 03 — THE NUMBERS)
 * Features animated scanning line, data-line background, radial counters for
 * verified numbers, and DATA TO BE ANNOUNCED placeholders for pending metrics.
 */
export function StatsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <RevealSection
      id="stats"
      className="relative overflow-hidden border-t border-border py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle scanning line & animated data curves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {!shouldReduceMotion && (
          <motion.div
            animate={{ y: ['0%', '100%'], opacity: [0, 0.35, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
          />
        )}

        <svg
          className="h-full w-full opacity-45"
          preserveAspectRatio="none"
          viewBox="0 0 1200 400"
          fill="none"
        >
          <motion.path
            d="M0 290 C 240 240, 420 330, 680 210 C 890 115, 1040 190, 1200 130"
            stroke="rgba(34, 211, 238, 0.22)"
            strokeWidth="1.2"
            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 1.4, ease: [0.22, 1, 0.36, 1] }
            }
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker={STATS_DATA.kicker}
            title={STATS_DATA.heading}
          />
          <p className="max-w-md font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-ink-subtle sm:text-[11px]">
            {STATS_DATA.note}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-10">
          {STATS_DATA.items.map((item) => (
            <StatCounter
              key={item.id}
              label={item.label}
              value={item.value}
              suffix={item.suffix}
              progress={item.progress || 0}
              verified={item.verified}
              detail={item.detail}
            />
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
