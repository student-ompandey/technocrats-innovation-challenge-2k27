import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { StatCounter } from './StatCounter';

/**
 * ImpactFunnel
 * Technical scale funnel linking 180 TEAMS REGISTERED -> 50 TEAMS SHORTLISTED -> 36H FINAL EXPERIENCE
 * without fabricating unverified percentages.
 */
export function ImpactFunnel({ funnel }) {
  const shouldReduceMotion = useReducedMotion();
  if (!funnel) return null;

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
      }
      className="relative border-y border-border bg-surface/55 py-7 px-4 sm:px-7"
    >
      <div className="flex items-center justify-between border-b border-border/70 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
        <span className="text-cyan">SELECTION_PIPELINE // VERIFIED SCALE</span>
        <span>2K26 FUNNEL</span>
      </div>

      <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Stage 1: 180 Registered */}
        <div className="lg:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            {funnel.registered.label}
          </p>
          <div className="mt-1.5 font-display text-4xl font-bold text-ink sm:text-5xl">
            <StatCounter value={funnel.registered.value} />
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden bg-white/[0.06]">
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '0% 50%' }}
              className="h-full w-full bg-cyan"
            />
          </div>
        </div>

        {/* Connector 1 */}
        <div className="hidden lg:col-span-1 lg:flex lg:justify-center">
          <ArrowRight className="h-5 w-5 text-cyan/70" />
        </div>

        {/* Stage 2: 50 Shortlisted */}
        <div className="lg:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            {funnel.shortlisted.label}
          </p>
          <div className="mt-1.5 font-display text-4xl font-bold text-cyan sm:text-5xl">
            <StatCounter value={funnel.shortlisted.value} />
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden bg-white/[0.06]">
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '0% 50%' }}
              className="h-full w-[28%] bg-gradient-to-r from-cyan to-violet"
            />
          </div>
        </div>

        {/* Connector + Final Experience */}
        <div className="flex items-center gap-3 border-t border-border/70 pt-4 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <ArrowRight className="h-4 w-4 shrink-0 text-accent" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              FINAL STAGE
            </p>
            <p className="mt-1 font-display text-xl font-bold uppercase tracking-tight text-ink">
              {funnel.outcomeLabel}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
