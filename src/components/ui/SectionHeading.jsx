import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * SectionHeading
 * Editorial section header with slight scroll-linked drift and subtle technical label.
 */
export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isCentered = align === 'center';

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const titleX = useTransform(scrollYProgress, [0, 1], [0, isCentered ? 0 : 12]);

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
      }
      className={[
        'space-y-3',
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {kicker && (
        <div
          className={[
            'flex items-center gap-3',
            isCentered ? 'justify-center' : 'justify-start',
          ].join(' ')}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
            {kicker}
          </span>
        </div>
      )}

      <motion.h2
        style={shouldReduceMotion ? undefined : { x: titleX }}
        className="font-display text-3xl font-bold uppercase leading-[0.96] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem] will-change-transform"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
