import { motion, useReducedMotion } from 'framer-motion';
import { ImpactMetric } from './ImpactMetric';

/**
 * DataRail
 * Horizontal architectural measurement rail connecting grouped metrics along a shared baseline.
 */
export function DataRail({ railLabel, metrics = [] }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative pt-5">
      {/* Top animated measurement line */}
      <div className="relative h-px w-full bg-border">
        <motion.div
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 1.0, ease: [0.22, 1, 0.36, 1] }
          }
          style={{ transformOrigin: '0% 50%' }}
          className="h-full w-40 bg-gradient-to-r from-cyan via-violet to-transparent"
        />
      </div>

      {railLabel && (
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-subtle">
          {railLabel}
        </p>
      )}

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
        {metrics.map((metric, idx) => (
          <ImpactMetric key={metric.id} metric={metric} index={idx} />
        ))}
      </div>
    </div>
  );
}
