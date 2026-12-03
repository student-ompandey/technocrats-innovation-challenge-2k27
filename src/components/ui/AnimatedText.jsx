import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * AnimatedText
 * Line-by-line or block editorial text reveal with slight upward slide and blur-to-sharp settle.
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

  if (lines && Array.isArray(lines)) {
    return (
      <Tag className={className}>
        {lines.map((line, index) => {
          const text = typeof line === 'string' ? line : line.text;
          const customClass = typeof line === 'object' ? line.className : '';
          const motionProps = immediate
            ? {
                initial: shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: '100%', filter: 'blur(4px)' },
                animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
              }
            : {
                initial: shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: '100%', filter: 'blur(4px)' },
                whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
                viewport: { once: true, amount: 0.3 },
              };

          return (
            <span key={text + index} className="block overflow-hidden py-0.5">
              <motion.span
                {...motionProps}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.72,
                        delay: delay + index * stagger,
                        ease: EASE_OUT,
                      }
                }
                className={['block', lineClassName, customClass]
                  .filter(Boolean)
                  .join(' ')}
              >
                {text}
              </motion.span>
            </span>
          );
        })}
      </Tag>
    );
  }

  const singleProps = immediate
    ? {
        initial: shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 18, filter: 'blur(4px)' },
        animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
      }
    : {
        initial: shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 18, filter: 'blur(4px)' },
        whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
        viewport: { once: true, amount: 0.25 },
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
