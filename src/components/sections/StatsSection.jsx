import { motion, useReducedMotion } from 'framer-motion';
import { STATS_DATA } from '../../data/archiveData';
import { RevealSection, SectionHeading, StatCounter } from '../ui';

const EASE_OUT = [0.22, 1, 0.36, 1];

const VERIFIED_SCALE_BARS = [
  {
    id: 'registered',
    label: 'Teams Registered',
    value: '180 Teams',
    ratio: 1,
    tone: 'bg-ink/85',
  },
  {
    id: 'shortlisted',
    label: 'Shortlisted Finalists',
    value: '50 Teams',
    ratio: 50 / 180,
    tone: 'bg-accent',
  },
  {
    id: 'sprint',
    label: 'Non-Stop Hackathon Sprint',
    value: '36 Hours',
    ratio: 36 / 180,
    tone: 'bg-accent/65',
  },
];

/**
 * StatsSection
 * Editorial statistics cards featuring viewport-triggered count-up metrics,
 * staggered reveal, drawing accent rules, and a verified funnel scale bar.
 */
export function StatsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <RevealSection id="stats" className="border-t border-border py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={STATS_DATA.eyebrow}
          title={STATS_DATA.heading}
          subtitle={STATS_DATA.subtitle}
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {STATS_DATA.metrics.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.44, delay: idx * 0.06, ease: EASE_OUT }
              }
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-[0_14px_32px_-18px_rgba(18,19,22,0.16)] sm:p-7"
            >
              {metric.accent && (
                <motion.span
                  aria-hidden="true"
                  initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.65, delay: 0.14 + idx * 0.05, ease: EASE_OUT }
                  }
                  style={{ transformOrigin: '0% 50%' }}
                  className="absolute top-0 right-0 left-0 h-0.5 bg-accent will-change-transform"
                />
              )}

              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                {metric.label}
              </p>

              <div className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                <StatCounter
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  format={metric.format}
                  accentClass={metric.accent ? 'text-accent' : 'text-ink'}
                />
              </div>

              <p className="mt-3 text-sm text-ink-muted">{metric.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Verified selection & sprint funnel visualization */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.12, ease: EASE_OUT }
          }
          className="mt-6 rounded-2xl border border-border bg-surface p-6 sm:p-7"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Selection Funnel &amp; Sprint Ratio
            </p>
            <p className="text-xs text-ink-muted">
              Verified 2026 progression: 180 teams registered to 50 campus finalists
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {VERIFIED_SCALE_BARS.map((bar, idx) => (
              <div key={bar.id} className="group">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-medium text-ink-muted">{bar.label}</span>
                  <span className="font-display text-sm font-bold text-ink">{bar.value}</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-soft">
                  <motion.div
                    initial={shouldReduceMotion ? { scaleX: bar.ratio } : { scaleX: 0 }}
                    whileInView={{ scaleX: bar.ratio }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.72, delay: 0.18 + idx * 0.08, ease: EASE_OUT }
                    }
                    style={{ transformOrigin: '0% 50%' }}
                    className={`h-full w-full rounded-full transition-opacity duration-200 group-hover:opacity-90 will-change-transform ${bar.tone}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </RevealSection>
  );
}
