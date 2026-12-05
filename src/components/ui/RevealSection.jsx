import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * RevealSection
 * Lightweight editorial viewport reveal wrapper using GPU opacity + translateY.
 */
export function RevealSection({
  children,
  delay = 0,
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
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={
        shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay, ease: EASE_OUT }
      }
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
