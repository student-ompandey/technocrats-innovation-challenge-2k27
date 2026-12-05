import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * SponsorCard
 * Consistent editorial sponsor card with smooth reveal, restrained hover scale,
 * shadow lift, and fixed-height image frame to avoid layout shifts.
 */
export function SponsorCard({ sponsor, index = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [sponsor.logo]);

  const showLogo = Boolean(sponsor.logo && !imgFailed);

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.44, delay: index * 0.08, ease: EASE_OUT }
      }
      className="group relative flex min-h-[212px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-[0_14px_32px_-16px_rgba(18,19,22,0.14)]"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-medium text-ink-muted transition-colors duration-200 group-hover:bg-accent-soft group-hover:text-accent">
          {sponsor.tierLabel}
        </span>
        <span className="text-xs text-ink-subtle">TIC 2K26</span>
      </div>

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.4, delay: 0.08 + index * 0.08, ease: EASE_OUT }
        }
        className="my-5 flex flex-col items-start gap-4"
      >
        {showLogo && (
          <div
            className={[
              'flex h-16 w-16 items-center justify-center rounded-xl border transition-[transform,box-shadow,border-color] duration-300 ease-out group-hover:scale-[1.05]',
              sponsor.logoSurface === 'dark'
                ? 'border-ink/20 bg-ink shadow-[0_6px_16px_-10px_rgba(18,19,22,0.35)] group-hover:shadow-[0_12px_24px_-12px_rgba(18,19,22,0.45)]'
                : 'border-border/80 bg-bg/70 shadow-[0_4px_12px_-8px_rgba(18,19,22,0.08)] group-hover:border-border-strong group-hover:shadow-[0_10px_22px_-12px_rgba(18,19,22,0.16)]',
              sponsor.logoPaddingClass || 'p-2',
            ].join(' ')}
          >
            <img
              src={sponsor.logo}
              alt={sponsor.logoAlt || sponsor.name}
              width={sponsor.logoWidth}
              height={sponsor.logoHeight}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
          </div>
        )}

        <h3 className="origin-left font-display text-xl font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-ink sm:text-2xl">
          {sponsor.name}
        </h3>
      </motion.div>

      <div className="border-t border-border pt-3 text-xs text-ink-subtle transition-colors duration-200 group-hover:text-ink-muted">
        Verified Sponsor
      </div>
    </motion.article>
  );
}
