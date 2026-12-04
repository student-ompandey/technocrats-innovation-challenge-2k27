import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * AnimatedText
 * Line-by-line or block editorial text reveal with masked upward slide.
 * Observes the unshifted outer container with amount: 'some' so child lines
 * starting at y: '100%' inside overflow-hidden never stall IntersectionObserver.
 */
export function AnimatedText({
  children,
  lines,
  as: Tag = 'div',
  delay = 0,
  stagger = 0.09,
  immediate = false,
  className = '',
  lineClassName = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motion[Tag] || motion.div;

  if (lines && Array.isArray(lines)) {
    return (
      <MotionTag
        initial={shouldReduceMotion ? 'visible' : 'hidden'}
        animate={immediate ? 'visible' : undefined}
        whileInView={immediate ? undefined : 'visible'}
        viewport={immediate ? undefined : { once: true, amount: 'some' }}
        className={className}
      >
        {lines.map((line, index) => {
          const text = typeof line === 'string' ? line : line.text;
          const customClass = typeof line === 'object' ? line.className : '';

          return (
            <span key={text + index} className="block overflow-hidden py-0.5">
              <motion.span
                variants={{
                  hidden: shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: '100%' },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.68,
                          delay: delay + index * stagger,
                          ease: EASE_OUT,
                        },
                  },
                }}
                className={['block', lineClassName, customClass]
                  .filter(Boolean)
                  .join(' ')}
              >
                {text}
              </motion.span>
            </span>
          );
        })}
      </MotionTag>
    );
  }

  const singleProps = immediate
    ? {
        initial: shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
      }
    : {
        initial: shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 'some' },
      };

  return (
    <motion.div
      {...singleProps}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.65, delay, ease: EASE_OUT }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
