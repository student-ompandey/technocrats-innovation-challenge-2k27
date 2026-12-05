import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * SponsorSpotlight
 * Clean featured white editorial card for the Title Sponsor with drawing divider,
 * subtle hover elevation, and layout-shift-safe logo loading.
 */
export function SponsorSpotlight({ sponsor }) {
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setImgLoaded(false);
  }, [sponsor.logo]);

  const showLogo = Boolean(sponsor.logo && !imgFailed);
  const showName = !showLogo && Boolean(sponsor.name);

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.48, ease: EASE_OUT }}
      className="group rounded-2xl border border-border bg-surface p-6 shadow-[0_2px_10px_-6px_rgba(18,19,22,0.06)] transition-[border-color,box-shadow] duration-200 hover:border-accent/35 hover:shadow-[0_14px_34px_-18px_rgba(232,90,27,0.18)] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {sponsor.tierLabel}
        </span>
        <span className="text-xs font-medium text-ink-subtle">
          {sponsor.secondaryLabel} • {sponsor.editionLabel}
        </span>
      </div>

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={
          shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.1, ease: EASE_OUT }
        }
        className="mt-5 flex min-h-[104px] items-center justify-center rounded-xl border border-dashed border-border-strong bg-bg/70 px-6 py-6 text-center transition-colors duration-200 group-hover:border-accent/35"
      >
        {showLogo ? (
          <div className="flex h-20 w-full items-center justify-center">
            <img
              src={sponsor.logo}
              alt={sponsor.name || sponsor.tierLabel}
              loading="lazy"
              decoding="async"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgFailed(true)}
              className={[
                'max-h-16 w-auto max-w-[260px] object-contain transition-all duration-300 group-hover:scale-[1.03] sm:max-h-20',
                imgLoaded ? 'opacity-100' : 'opacity-0',
              ].join(' ')}
            />
          </div>
        ) : showName ? (
          <h3 className="font-display text-2xl font-bold tracking-tight text-ink transition-transform duration-300 group-hover:scale-[1.02] sm:text-3xl">
            {sponsor.name}
          </h3>
        ) : (
          <div className="space-y-1 transition-transform duration-300 group-hover:scale-[1.01]">
            <p className="font-display text-lg font-semibold text-ink">
              {sponsor.reservedTitle}
            </p>
            <p className="text-xs text-ink-muted">{sponsor.reservedSubtitle}</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
