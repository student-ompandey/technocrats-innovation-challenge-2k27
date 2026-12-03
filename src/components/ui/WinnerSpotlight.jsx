import { useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { WinnerVisual } from './WinnerVisual';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * WinnerSpotlight
 * Editorial spotlight entry for an individual winner.
 * - Primary (01): dominant asymmetric left-info / right-visual layout with
 *   choreographed rank -> label -> team -> project -> visual -> metadata -> connector reveal.
 * - Secondary (02, 03, ...): alternating desktop layouts (visual-left / info-right on even index)
 *   while maintaining consistent rank -> label -> team -> project -> visual flow on mobile.
 */
export function WinnerSpotlight({
  entry,
  index = 0,
  isPrimary = false,
  onInViewActive,
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInViewCenter = useInView(ref, { margin: '-42% 0px -42% 0px' });

  useEffect(() => {
    if (isInViewCenter && onInViewActive) {
      onInViewActive(index);
    }
  }, [isInViewCenter, index, onInViewActive]);

  // Alternate visual/info sides for secondary winners on lg+ desktop
  const visualFirstDesktop = !isPrimary && index % 2 === 1;

  const timing = (delay = 0, duration = 0.6) =>
    shouldReduceMotion ? { duration: 0 } : { duration, delay, ease: EASE_OUT };

  const infoColumn = (
    <div
      className={[
        'order-1 space-y-5',
        isPrimary ? 'lg:col-span-5' : 'lg:col-span-6',
        visualFirstDesktop ? 'lg:order-2 lg:pl-6' : 'lg:order-1',
      ].join(' ')}
    >
      {/* 1 & 2. Large Rank Number + Role Label */}
      <div className="flex items-baseline gap-4">
        <motion.span
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={timing(0.05, 0.55)}
          className={[
            'font-display font-bold leading-none tracking-[-0.04em]',
            isPrimary
              ? 'text-6xl text-cyan sm:text-7xl lg:text-8xl'
              : 'text-5xl text-ink/30 sm:text-6xl',
          ].join(' ')}
        >
          {entry.rank}
        </motion.span>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={timing(0.14, 0.5)}
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em]"
        >
          <span
            className={[
              'h-1.5 w-1.5 rounded-full',
              isPrimary ? 'bg-accent' : 'bg-cyan',
            ].join(' ')}
          />
          <span className={isPrimary ? 'text-accent' : 'text-cyan'}>
            {entry.roleLabel} / {entry.rank}
          </span>
        </motion.div>
      </div>

      {/* 3. Team Name (Masked Slide) */}
      <div className="overflow-hidden py-0.5">
        <motion.h3
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '100%' }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={timing(0.22, 0.65)}
          className={[
            'font-display font-bold uppercase leading-[1.02] tracking-[-0.025em] text-ink',
            isPrimary
              ? 'text-2xl sm:text-4xl lg:text-[2.6rem]'
              : 'text-2xl sm:text-3xl',
          ].join(' ')}
        >
          {entry.teamName}
        </motion.h3>
      </div>

      {/* 4. Project Title */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={timing(0.32, 0.55)}
        className="space-y-1"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
          PROJECT
        </p>
        <p className="font-mono text-sm font-medium uppercase tracking-[0.14em] text-cyan sm:text-base">
          {entry.projectTitle}
        </p>
      </motion.div>

      {/* 6. Supporting Track Metadata */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={timing(0.42, 0.5)}
        className="flex flex-wrap items-center gap-6 border-t border-border/80 pt-4 font-mono text-[10px] uppercase tracking-[0.18em]"
      >
        <div>
          <span className="block text-ink-subtle">TRACK</span>
          <span className="mt-0.5 block text-ink-muted">{entry.track}</span>
        </div>
        <div>
          <span className="block text-ink-subtle">EDITION</span>
          <span className="mt-0.5 block text-ink-muted">TIC // 2K26</span>
        </div>
      </motion.div>

      {/* 7. Subtle Highlight Connector Line */}
      <div className="hidden lg:block pt-2">
        <motion.div
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={timing(0.5, 0.7)}
          style={{
            transformOrigin: visualFirstDesktop ? '100% 50%' : '0% 50%',
          }}
          className={[
            'h-px w-full bg-gradient-to-r',
            visualFirstDesktop
              ? 'from-transparent via-cyan/60 to-accent/70'
              : 'from-accent/70 via-cyan/60 to-transparent',
          ].join(' ')}
        />
      </div>
    </div>
  );

  const visualColumn = (
    <div
      className={[
        'order-2',
        isPrimary ? 'lg:col-span-7' : 'lg:col-span-6',
        visualFirstDesktop ? 'lg:order-1' : 'lg:order-2',
      ].join(' ')}
    >
      {/* 5. Technical Project Visual */}
      <WinnerVisual entry={entry} isPrimary={isPrimary} />
    </div>
  );

  return (
    <article
      id={entry.id}
      ref={ref}
      className={[
        'grid grid-cols-1 items-center gap-8 border-b border-border/70 pb-14 last:border-b-0 last:pb-0 sm:pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-20',
      ].join(' ')}
    >
      {infoColumn}
      {visualColumn}
    </article>
  );
}
