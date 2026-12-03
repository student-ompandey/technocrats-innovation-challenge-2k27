import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

/**
 * StatCounter
 * Viewport-triggered counter with subtle radial progress indicator for verified numbers
 * and an intentional non-fabricated placeholder (`— / DATA TO BE ANNOUNCED`) for pending metrics.
 */
export function StatCounter({
  value,
  suffix = '',
  progress = 0,
  label,
  detail,
  verified = false,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    shouldReduceMotion && typeof value === 'number' ? value : 0
  );

  useEffect(() => {
    if (typeof value !== 'number' || !isInView) return;
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [value, isInView, shouldReduceMotion]);

  const isNumeric = typeof value === 'number';
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeTarget = circumference - (circumference * Math.min(100, progress)) / 100;

  return (
    <div
      ref={ref}
      className="group relative border-t border-border pt-5 transition-colors duration-300 hover:border-cyan/60"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
          {label}
        </span>

        {/* Animated circular progress ring for verified metrics */}
        {isNumeric ? (
          <svg className="h-8 w-8 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
            <circle
              cx="18"
              cy="18"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
            />
            <motion.circle
              cx="18"
              cy="18"
              r={radius}
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={
                isInView
                  ? { strokeDashoffset: strokeTarget }
                  : { strokeDashoffset: circumference }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 1.3, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </svg>
        ) : (
          <span
            className="h-1.5 w-1.5 rounded-full bg-ink-subtle/60"
            aria-hidden="true"
          />
        )}
      </div>

      <div className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        {isNumeric ? (
          <span
            className="text-ink"
            style={
              verified
                ? { textShadow: '0 0 24px rgba(34, 211, 238, 0.14)' }
                : undefined
            }
          >
            {displayValue}
            {suffix && <span className="text-cyan">{suffix}</span>}
          </span>
        ) : (
          <span className="text-ink-subtle">—</span>
        )}
      </div>

      {detail && (
        <p
          className={[
            'mt-2 font-mono text-[10px] uppercase tracking-[0.14em]',
            isNumeric ? 'text-ink-muted' : 'text-ink-subtle',
          ].join(' ')}
        >
          {detail}
        </p>
      )}
    </div>
  );
}
