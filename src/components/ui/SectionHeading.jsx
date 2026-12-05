import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * SectionHeading
 * Editorial section header with masked line reveal, staggered eyebrow pill,
 * drawing accent divider hairline, and optional right-side action slot.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action = null,
}) {
  const shouldReduceMotion = useReducedMotion();
  const centered = align === 'center';

  return (
    <motion.div
      initial={shouldReduceMotion ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      className="space-y-5"
    >
      <div
        className={[
          'flex flex-col gap-4',
          centered
            ? 'mx-auto max-w-2xl items-center text-center'
            : 'lg:flex-row lg:items-end lg:justify-between',
        ].join(' ')}
      >
        <div className={centered ? 'space-y-3' : 'max-w-2xl space-y-3'}>
          {eyebrow && (
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.4, ease: EASE_OUT },
                },
              }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-accent shadow-[0_1px_2px_rgba(18,19,22,0.03)]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                {eyebrow}
              </span>
            </motion.div>
          )}

          <div className="overflow-hidden py-0.5">
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: '100%' },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.56, delay: 0.06, ease: EASE_OUT },
                },
              }}
              className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
            >
              {title}
            </motion.h2>
          </div>

          {subtitle && (
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.46, delay: 0.14, ease: EASE_OUT },
                },
              }}
              className="text-base leading-relaxed text-ink-muted sm:text-[17px]"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {action && !centered && (
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 8 },
              visible: {
                opacity: 1,
                y: 0,
                transition: shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.44, delay: 0.16, ease: EASE_OUT },
              },
            }}
            className="shrink-0 pt-1"
          >
            {action}
          </motion.div>
        )}
      </div>

      {/* Subtle drawing editorial hairline */}
      <div className="h-px w-full overflow-hidden bg-border/60">
        <motion.div
          variants={{
            hidden: { scaleX: 0 },
            visible: {
              scaleX: 1,
              transition: shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.72, delay: 0.12, ease: EASE_OUT },
            },
          }}
          style={{ transformOrigin: centered ? '50% 50%' : '0% 50%' }}
          className="h-full w-full bg-gradient-to-r from-accent/45 via-border-strong to-transparent will-change-transform"
        />
      </div>
    </motion.div>
  );
}
