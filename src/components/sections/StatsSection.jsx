import { motion, useReducedMotion } from 'framer-motion';
import { STATS_DATA } from '../../data/archiveData';
import {
  AnimatedText,
  DataRail,
  ImpactFunnel,
  InteractiveSurface,
  RevealSection,
  StatCounter,
  TechnicalLabel,
} from '../ui';

/**
 * StatsSection (Section 03 — THE NUMBERS)
 * Editorial data report pairing a monumental primary metric (180 TEAMS REGISTERED),
 * selection funnel visualization (180 -> 50 -> 36H), and structured data rails.
 */
export function StatsSection() {
  const shouldReduceMotion = useReducedMotion();
  const primary = STATS_DATA.primaryMetric;

  return (
    <RevealSection
      id="stats"
      className="relative overflow-hidden border-t border-border pt-0 pb-16 sm:pb-24 lg:pb-28"
    >
      {/* Continuation from Experience data stream into horizontal measurement rail */}
      <div aria-hidden="true" className="mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center">
          <div className="h-10 w-px bg-gradient-to-b from-cyan/60 to-border" />
          <motion.div
            initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
            }
            className="h-px w-full bg-gradient-to-r from-transparent via-cyan/50 to-transparent"
          />
        </div>
      </div>

      {/* Subtle architectural backdrop curves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
      >
        <svg
          className="h-full w-full"
          preserveAspectRatio="none"
          viewBox="0 0 1200 500"
          fill="none"
        >
          <motion.path
            d="M0 360 C 260 300, 480 390, 740 240 C 930 130, 1080 210, 1200 140"
            stroke="rgba(34, 211, 238, 0.2)"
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

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        {/* Top Editorial Anchor: Heading + Primary Metric (180 TEAMS REGISTERED) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <TechnicalLabel code={STATS_DATA.index} variant="cyan">
              {STATS_DATA.kicker}
            </TechnicalLabel>

            <AnimatedText
              as="h2"
              lines={[{ text: STATS_DATA.heading }]}
              className="mt-5 font-display text-[clamp(2.4rem,8vw,4.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] text-ink"
            />

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
              {STATS_DATA.subtitle}
            </p>
          </div>

          {/* Primary Anchor Metric */}
          <InteractiveSurface
            tilt={2.4}
            lift={-3}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
            }
            data-cursor="interactive"
            className="border border-border-strong bg-surface/75 p-6 sm:p-8 lg:col-span-6"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-cyan"
            />
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 h-3 w-3 border-b-2 border-r-2 border-accent"
            />

            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">
              <span>PRIMARY_METRIC // 01</span>
              <span className="text-ink-subtle">VERIFIED</span>
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="font-display text-6xl font-bold leading-none tracking-[-0.04em] text-ink sm:text-7xl lg:text-8xl">
                <StatCounter value={primary.value} accentClass="text-cyan" />
              </div>

              <div className="sm:text-right">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink sm:text-sm">
                  {primary.label}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  {primary.detail}
                </p>
              </div>
            </div>
          </InteractiveSurface>
        </div>

        {/* Technical Funnel Visualization: 180 -> 50 -> 36H */}
        <div className="mt-12">
          <ImpactFunnel funnel={STATS_DATA.funnel} />
        </div>

        {/* Structured Measurement Data Rails */}
        <div className="mt-12 space-y-10">
          <DataRail
            railLabel="RAIL_01 // PARTICIPATION & PRIZE POOL"
            metrics={STATS_DATA.communityRail}
          />

          <DataRail
            railLabel="RAIL_02 // FORMAT & MENTORSHIP"
            metrics={STATS_DATA.formatRail}
          />
        </div>

        {/* Subtle Closing Impact Strip */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
            {STATS_DATA.closingStatement}
          </span>
          <span>03—05 APRIL 2026</span>
        </div>
      </div>
    </RevealSection>
  );
}
