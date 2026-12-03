import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { WINNERS_DATA } from '../../data/archiveData';
import { ParallaxImage, RevealSection, SectionHeading } from '../ui';

/**
 * WinnersSection (Section 04 — WINNERS)
 * Podium showcase for 01 WINNER, 02 RUNNER UP, and 03 SECOND RUNNER UP.
 */
export function WinnersSection() {
  const [selectedId, setSelectedId] = useState(WINNERS_DATA.entries[0].id);
  const shouldReduceMotion = useReducedMotion();

  const [first, second, third] = WINNERS_DATA.entries;

  const renderPedestal = (entry, isPrimary, desktopOrderClass) => {
    const isFocused = selectedId === entry.id;

    return (
      <motion.article
        key={entry.id}
        initial={
          shouldReduceMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: isPrimary ? 22 : 34 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                duration: 0.65,
                delay: isPrimary ? 0.05 : 0.14,
                ease: [0.22, 1, 0.36, 1],
              }
        }
        onClick={() => setSelectedId(entry.id)}
        data-cursor="interactive"
        className={[
          'group relative flex cursor-pointer flex-col justify-between overflow-hidden border transition-all duration-500',
          desktopOrderClass,
          isPrimary ? 'p-5 sm:p-8' : 'p-5 sm:p-6',
          isFocused
            ? 'border-border-cyan bg-surface-elevated/95 shadow-[0_0_40px_rgba(34,211,238,0.12)]'
            : 'border-border bg-surface/75 hover:border-border-strong',
        ].join(' ')}
      >
        <div
          aria-hidden="true"
          className={[
            'pointer-events-none absolute inset-0 transition-opacity duration-500',
            isPrimary || isFocused ? 'opacity-100' : 'opacity-0 group-hover:opacity-60',
          ].join(' ')}
          style={{
            background: isPrimary
              ? 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(34,211,238,0.14) 0%, rgba(255,107,43,0.06) 45%, transparent 75%)'
              : 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139,92,246,0.12) 0%, transparent 70%)',
          }}
        />

        {(isPrimary || isFocused) && !shouldReduceMotion && (
          <motion.span
            aria-hidden="true"
            animate={{ x: ['-40%', '120%'] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              repeatDelay: 2,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute top-0 left-0 h-[2px] w-1/2 bg-gradient-to-r from-transparent via-cyan to-transparent"
          />
        )}

        <div className="relative z-10 space-y-5">
          {/* Animated Ranking Indicator + Category */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <span
                className={[
                  'font-mono text-[10px] uppercase tracking-[0.2em]',
                  isPrimary ? 'text-accent' : 'text-cyan',
                ].join(' ')}
              >
                {entry.category}
              </span>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                {entry.teamName}
              </p>
            </div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex items-center gap-2"
            >
              {isPrimary && (
                <Trophy className="h-4 w-4 text-accent" strokeWidth={1.6} />
              )}
              <span
                className={[
                  'font-display font-bold leading-none tracking-tight',
                  isPrimary
                    ? 'text-5xl text-cyan sm:text-6xl'
                    : 'text-4xl text-white/25 group-hover:text-cyan/70',
                ].join(' ')}
              >
                {entry.rank}
              </span>
            </motion.div>
          </div>

          <ParallaxImage
            src={entry.image}
            code={`PODIUM_${entry.rank} // ${entry.category}`}
            caption={entry.achievement}
            aspectClass={isPrimary ? 'aspect-[16/9]' : 'aspect-[16/10]'}
            parallaxStrength={isPrimary ? 20 : 14}
          />

          <div>
            <h3
              className={[
                'font-display font-bold uppercase leading-[1.06] tracking-tight text-ink',
                isPrimary ? 'text-xl sm:text-3xl' : 'text-lg sm:text-xl',
              ].join(' ')}
            >
              {entry.projectTitle}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
              {entry.summary}
            </p>
          </div>
        </div>
      </motion.article>
    );
  };

  return (
    <RevealSection
      id="winners"
      className="relative overflow-hidden border-t border-border py-14 sm:py-20 lg:py-24"
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-20%', '20%', '-20%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-12 left-1/4 h-72 w-1/2 rounded-full blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
          }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          kicker={WINNERS_DATA.kicker}
          title={WINNERS_DATA.heading}
          subtitle={WINNERS_DATA.subtitle}
        />

        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-6">
          {first && renderPedestal(first, true, 'lg:col-span-6 lg:order-2')}
          {second && renderPedestal(second, false, 'lg:col-span-3 lg:order-1')}
          {third && renderPedestal(third, false, 'lg:col-span-3 lg:order-3')}
        </div>
      </div>
    </RevealSection>
  );
}
