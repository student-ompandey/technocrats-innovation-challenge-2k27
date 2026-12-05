import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

const INDIAN_FORMATTER = new Intl.NumberFormat('en-IN');

/**
 * StatCounter
 * Smooth count-up numerical readout triggered strictly once on viewport entry.
 * Supports prefixes (e.g. ₹), suffixes (e.g. +, H, DAYS), and Indian comma grouping.
 */
export function StatCounter({
  value,
  prefix = '',
  suffix = '',
  format = 'default',
  className = '',
  accentClass = 'text-accent',
}) {
  const ref = useRef(null);
  const hasAnimatedRef = useRef(false);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();

  const [displayValue, setDisplayValue] = useState(
    shouldReduceMotion && typeof value === 'number' ? value : 0
  );

  useEffect(() => {
    if (typeof value !== 'number' || !isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [value, isInView, shouldReduceMotion]);

  if (typeof value !== 'number') {
    return (
      <span ref={ref} className={`text-ink-subtle ${className}`}>
        —
      </span>
    );
  }

  const formatted =
    format === 'indian'
      ? INDIAN_FORMATTER.format(displayValue)
      : String(displayValue);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix && <span className={accentClass}>{prefix}</span>}
      <span>{formatted}</span>
      {suffix && <span className={accentClass}>{suffix}</span>}
    </span>
  );
}
