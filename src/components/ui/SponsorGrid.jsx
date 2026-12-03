import { motion, useReducedMotion } from 'framer-motion';
import { InteractiveSurface } from './InteractiveSurface';

/**
 * SponsorGrid
 * Premium Partners & Support wall featuring dual-direction subtle marquees
 * and monochrome-to-illuminated partner plaques.
 */
export function SponsorGrid({
  partners = [],
  marqueeForward = [],
  marqueeReverse = [],
}) {
  const shouldReduceMotion = useReducedMotion();
  const forwardLoop = [...marqueeForward, ...marqueeForward];
  const reverseLoop = [...marqueeReverse, ...marqueeReverse];

  return (
    <div className="space-y-6">
      {/* Dual-direction architectural marquee bands */}
      {(marqueeForward.length > 0 || marqueeReverse.length > 0) && (
        <div className="overflow-hidden border-y border-border bg-surface/55">
          {marqueeForward.length > 0 && (
            <div className="border-b border-border/60 py-2.5">
              <motion.div
                animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 26, repeat: Infinity, ease: 'linear' }
                }
                className="flex w-max items-center gap-10 whitespace-nowrap pr-10"
              >
                {forwardLoop.map((tag, idx) => (
                  <span
                    key={`fwd-${tag}-${idx}`}
                    className="inline-flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted"
                  >
                    <span className="h-1 w-1 rounded-full bg-cyan" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>
          )}

          {marqueeReverse.length > 0 && (
            <div className="py-2.5">
              <motion.div
                animate={shouldReduceMotion ? undefined : { x: ['-50%', '0%'] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 30, repeat: Infinity, ease: 'linear' }
                }
                className="flex w-max items-center gap-10 whitespace-nowrap pr-10"
              >
                {reverseLoop.map((tag, idx) => (
                  <span
                    key={`rev-${tag}-${idx}`}
                    className="inline-flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-subtle"
                  >
                    <span className="h-1 w-1 rounded-full bg-violet" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>
          )}
        </div>
      )}

      {/* Monochrome-first sponsor plaques */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((partner, idx) => (
          <InteractiveSurface
            key={partner.id}
            tilt={3.5}
            lift={-3}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }
            }
            data-cursor="interactive"
            className="group flex min-h-[136px] flex-col justify-between border border-border bg-surface/80 p-5 md:hover:border-border-cyan md:hover:bg-surface-elevated sm:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle transition-colors duration-300 group-hover:text-cyan">
                {partner.tier}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-white/15 transition-all duration-300 group-hover:bg-cyan group-hover:shadow-[0_0_12px_rgba(34,211,238,0.8)]"
              />
            </div>

            <div className="my-3 flex items-center justify-center py-2">
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className="max-h-11 w-auto opacity-55 grayscale transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                />
              ) : (
                <span className="font-display text-base font-semibold uppercase tracking-[0.14em] text-ink-muted/70 transition-all duration-500 group-hover:scale-[1.03] group-hover:text-ink sm:text-lg">
                  {partner.name}
                </span>
              )}
            </div>

            <div
              aria-hidden="true"
              className="h-px w-0 bg-gradient-to-r from-cyan via-violet to-accent transition-all duration-500 group-hover:w-full"
            />
          </InteractiveSurface>
        ))}
      </div>
    </div>
  );
}
