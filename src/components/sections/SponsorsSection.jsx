import { motion, useReducedMotion } from 'framer-motion';
import { SPONSORS_ARCHIVE } from '../../data/sponsorsData';
import {
  SponsorCard,
  SponsorSpotlight,
  TechnicalLabel,
} from '../ui';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * SponsorsSection (Section 06 — THE ALLIANCES)
 * Architectural partnership showcase:
 * Intro -> Featured Title Sponsor Spotlight (reserved placeholder)
 * -> Asymmetric Editorial Tier Showcase (Gold Tier, Silver Tier, Tech Support).
 */
export function SponsorsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [goldSponsor, silverSponsor, supportSponsor] = SPONSORS_ARCHIVE.tiers;

  return (
    <section
      id="sponsors"
      className="relative overflow-x-clip border-t border-border py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural background grid */}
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
        {/* 1. Choreographed Section Intro */}
        <div className="space-y-5">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.04, ease: EASE_OUT }
            }
          >
            <TechnicalLabel code={SPONSORS_ARCHIVE.index} variant="cyan">
              {SPONSORS_ARCHIVE.kicker}
            </TechnicalLabel>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              className="lg:col-span-8"
            >
              <h2 className="font-display text-[clamp(2.15rem,7.8vw,4.6rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em]">
                {SPONSORS_ARCHIVE.headingLines.map((line, idx) => (
                  <span key={line} className="block overflow-hidden py-0.5">
                    <motion.span
                      variants={{
                        hidden: shouldReduceMotion
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: '100%' },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: shouldReduceMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.65,
                                delay: 0.08 + idx * 0.09,
                                ease: EASE_OUT,
                              },
                        },
                      }}
                      className={[
                        'block',
                        idx === 1 ? 'text-cyan' : 'text-ink',
                      ].join(' ')}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h2>
            </motion.div>

            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.55, delay: 0.24, ease: EASE_OUT }
              }
              className="lg:col-span-4"
            >
              <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
                {SPONSORS_ARCHIVE.subtitle}
              </p>
            </motion.div>
          </div>

          {/* Drawing horizontal technical border line */}
          <div className="relative mt-2 h-px w-full overflow-hidden bg-border">
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.85, delay: 0.14, ease: EASE_OUT }
              }
              style={{ transformOrigin: '0% 50%' }}
              className="h-px w-full bg-gradient-to-r from-cyan via-accent/60 to-transparent"
            />
          </div>
        </div>

        {/* 2. Featured Title Sponsor Spotlight */}
        <div className="mt-10 sm:mt-14">
          <SponsorSpotlight sponsor={SPONSORS_ARCHIVE.titleSponsor} />
        </div>

        {/* 3. Editorial Asymmetric Tier Showcase (Gold -> Silver -> Tech Support) */}
        <div className="mt-6 space-y-5 sm:mt-8 sm:space-y-6 lg:mt-10">
          {/* Primary Asymmetric Pair: Gold Tier (7 cols) + Silver Tier (5 cols) */}
          <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
            {goldSponsor && (
              <SponsorCard
                sponsor={goldSponsor}
                index={0}
                parallaxOffset={8}
                className="lg:col-span-7"
              />
            )}

            {silverSponsor && (
              <SponsorCard
                sponsor={silverSponsor}
                index={1}
                parallaxOffset={14}
                className="lg:col-span-5"
              />
            )}
          </div>

          {/* Secondary Asymmetric Row: Architectural Axis Margin + Tech Support (8 cols) */}
          {supportSponsor && (
            <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.6, delay: 0.18, ease: EASE_OUT }
                }
                className="hidden flex-col justify-between border-t border-border/70 py-5 pr-4 lg:col-span-4 lg:flex"
              >
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ink-subtle">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-bright/80" />
                  <span>ALLIANCE REGISTRY // 01—03</span>
                </div>

                <div className="my-auto h-px w-24 bg-gradient-to-r from-border-strong to-transparent" />

                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-subtle">
                  TIC // 2K26
                </span>
              </motion.div>

              <SponsorCard
                sponsor={supportSponsor}
                index={2}
                parallaxOffset={6}
                className="lg:col-span-8"
              />
            </div>
          )}
        </div>

        {/* 4. Section End Transition toward Testimonials */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: 0.65, ease: EASE_OUT }
          }
          className="mt-16 flex flex-col items-center border-t border-border/70 pt-10 sm:mt-20 sm:pt-12"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan">
            {SPONSORS_ARCHIVE.closingMark}
          </span>
          <div
            aria-hidden="true"
            className="mt-5 h-10 w-px bg-gradient-to-b from-cyan/60 via-accent/50 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
