import { useCallback, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WINNERS_DATA } from '../../data/archiveData';
import {
  AnimatedText,
  RevealSection,
  TechnicalLabel,
  WinnerIndex,
  WinnerSpotlight,
} from '../ui';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * WinnersSection (Section 04 — THE WINNERS)
 * Editorial winner spotlight sequence:
 * Intro -> Winner 01 (primary asymmetric spotlight) -> Winner 02 (visual left)
 * -> Winner 03 (info left) -> Final Recognition transition into Gallery.
 */
export function WinnersSection() {
  const shouldReduceMotion = useReducedMotion();
  const lastIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const entries = WINNERS_DATA.entries;

  const handleActiveChange = useCallback((idx) => {
    if (idx !== lastIndexRef.current) {
      lastIndexRef.current = idx;
      setActiveIndex(idx);
    }
  }, []);

  return (
    <RevealSection
      id="winners"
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
        {/* Section Intro */}
        <div className="space-y-5">
          <TechnicalLabel code={WINNERS_DATA.index} variant="cyan">
            {WINNERS_DATA.kicker}
          </TechnicalLabel>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <AnimatedText
                as="h2"
                lines={WINNERS_DATA.headingLines.map((text, idx) => ({
                  text,
                  className: idx === 1 ? 'text-cyan' : 'text-ink',
                }))}
                className="font-display text-[clamp(2.3rem,8vw,4.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em]"
              />
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
                {WINNERS_DATA.subtitle}
              </p>
            </div>
          </div>

          {/* Thin technical line drawing across */}
          <div className="relative mt-2 h-px w-full overflow-hidden bg-border">
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.9, ease: EASE_OUT }
              }
              style={{ transformOrigin: '0% 50%' }}
              className="h-px w-full bg-gradient-to-r from-cyan via-violet/60 to-transparent"
            />
          </div>
        </div>

        {/* Sticky Index + Sequential Spotlights */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Interactive Winner Index Rail */}
          <div className="lg:col-span-2 lg:sticky lg:top-28">
            <WinnerIndex
              entries={entries}
              activeIndex={activeIndex}
              onSelect={handleActiveChange}
            />
          </div>

          {/* Winner Sequence */}
          <div className="space-y-14 sm:space-y-16 lg:col-span-10 lg:space-y-20">
            {entries.map((entry, idx) => (
              <WinnerSpotlight
                key={entry.id}
                entry={entry}
                index={idx}
                isPrimary={idx === 0}
                onInViewActive={handleActiveChange}
              />
            ))}
          </div>
        </div>

        {/* Final Recognition Closing Transition */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.7, ease: EASE_OUT }
          }
          className="mt-16 border-t border-border/80 pt-12 text-center sm:mt-20 sm:pt-14"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-subtle">
            ARCHIVE_RECOGNITION // 2K26
          </p>
          <div className="mt-4 font-display text-3xl font-bold uppercase leading-[0.98] tracking-[-0.03em] sm:text-5xl">
            {WINNERS_DATA.closingLines.map((line) => (
              <span
                key={line.text}
                className={[
                  'block',
                  line.accent ? 'text-cyan' : 'text-ink',
                ].join(' ')}
              >
                {line.text}
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="mx-auto mt-8 h-10 w-px bg-gradient-to-b from-cyan/60 to-transparent"
          />
        </motion.div>
      </div>
    </RevealSection>
  );
}
