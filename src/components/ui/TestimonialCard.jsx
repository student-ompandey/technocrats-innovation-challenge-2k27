import { motion, useReducedMotion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { InteractiveSurface } from './InteractiveSurface';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * TestimonialCard
 * Compact architectural participant voice card with restrained hover highlight,
 * quotation mark detail, verified attribution/placeholder status, and reduced-motion support.
 */
export function TestimonialCard({ item, index = 0, className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  const isAccentOrange = item.accent === 'accent';

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.55, delay: index * 0.07, ease: EASE_OUT }
      }
      className={className}
    >
      <InteractiveSurface
        as="blockquote"
        tilt={1.6}
        lift={-2}
        glowColor={
          isAccentOrange
            ? 'rgba(255, 107, 43, 0.11)'
            : 'rgba(34, 211, 238, 0.11)'
        }
        data-cursor="interactive"
        className={[
          'group relative flex h-full flex-col justify-between border border-border bg-surface/80 p-5 sm:p-6',
          'transition-colors duration-300',
          isAccentOrange
            ? 'md:hover:border-border-accent md:hover:bg-surface-elevated/90'
            : 'md:hover:border-border-cyan md:hover:bg-surface-elevated/90',
        ].join(' ')}
      >
        {/* Top quote mark + archive index */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <span
            aria-hidden="true"
            className={[
              'inline-flex h-7 w-7 items-center justify-center border border-border bg-bg/70 transition-colors duration-300',
              isAccentOrange
                ? 'text-accent/85 group-hover:border-border-accent'
                : 'text-cyan/85 group-hover:border-border-cyan',
            ].join(' ')}
          >
            <Quote className="h-3.5 w-3.5" strokeWidth={1.75} />
          </span>

          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
            VOICE // {item.index}
          </span>
        </div>

        {/* Concise 2–3 line quote / placeholder copy */}
        <p className="relative z-10 my-4 text-sm leading-relaxed text-ink/90 sm:my-5 sm:text-[15px]">
          “{item.quote}”
        </p>

        {/* Bottom attribution rail */}
        <footer className="relative z-10 flex items-end justify-between gap-3 border-t border-border/80 pt-3.5">
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold tracking-[-0.01em] text-ink">
              {item.name}
            </p>
            {item.designation ? (
              <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                {item.designation}
              </p>
            ) : (
              <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                {item.placeholderStatus}
              </p>
            )}
          </div>

          <span
            aria-hidden="true"
            className={[
              'mb-1 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300',
              isAccentOrange
                ? 'bg-accent/60 group-hover:bg-accent'
                : 'bg-cyan/60 group-hover:bg-cyan',
            ].join(' ')}
          />
        </footer>
      </InteractiveSurface>
    </motion.div>
  );
}
