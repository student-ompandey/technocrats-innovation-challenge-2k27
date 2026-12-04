import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * RevealSection
 * Reusable viewport-triggered entrance wrapper with subtle scale and blur-to-sharp transition.
 */
export function RevealSection({
  children,
  delay = 0,
  y = 24,
  className = '',
  id,
  as = 'section',
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motion[as] || motion.section;

  return (
    <MotionTag
      id={id}
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, y, scale: 0.99 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.72, delay, ease: EASE_OUT }
      }
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
