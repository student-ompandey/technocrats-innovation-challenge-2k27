import { useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

/**
 * JourneyStage
 * Individual stage row along the 01–05 journey spine with subdued inactive state
 * and expanded, illuminated active state (~500ms smooth transition).
 */
export function JourneyStage({
  stage,
  index,
  isActive,
  isReached,
  onSelect,
  onInViewActive,
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { margin: '-42% 0px -42% 0px' });

  useEffect(() => {
    if (isInView && onInViewActive) {
      onInViewActive(index);
    }
  }, [isInView, index, onInViewActive]);

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => onSelect?.(index)}
      onMouseEnter={() => onSelect?.(index)}
      data-cursor="interactive"
      aria-current={isActive ? 'step' : undefined}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              opacity: isActive ? 1 : isReached ? 0.58 : 0.36,
              x: isActive ? 6 : 0,
            }
      }
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={[
        'group relative w-full border-l-2 py-4 pl-5 pr-4 text-left transition-colors duration-300 focus-visible:outline-none sm:py-5 sm:pl-7',
        isActive
          ? 'border-cyan bg-surface/75'
          : isReached
          ? 'border-border-strong bg-transparent md:hover:bg-surface/50'
          : 'border-border/50 bg-transparent md:hover:border-border-strong md:hover:bg-surface/35',
      ].join(' ')}
    >
      {/* Top stage metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span
            className={[
              'origin-left font-display text-2xl font-bold leading-none transition-all duration-300 sm:text-3xl',
              isActive
                ? 'scale-110 text-cyan'
                : 'scale-90 text-ink-subtle',
            ].join(' ')}
            style={
              isActive
                ? { textShadow: '0 0 18px rgba(34,211,238,0.28)' }
                : undefined
            }
          >
            {stage.step}
          </span>

          <h3
            className={[
              'origin-left font-display text-xl font-bold uppercase tracking-tight transition-all duration-300 sm:text-2xl',
              isActive
                ? 'scale-105 text-ink'
                : 'scale-95 text-ink-muted group-hover:text-ink',
            ].join(' ')}
          >
            {stage.title}
          </h3>
        </div>

        <span
          className={[
            'font-mono text-[9px] uppercase tracking-[0.18em] transition-opacity duration-500 sm:text-[10px]',
            isActive ? 'opacity-100 text-accent' : 'opacity-0 group-hover:opacity-70 text-ink-subtle',
          ].join(' ')}
        >
          {stage.meta}
        </span>
      </div>

      {/* Supporting description & technical codeTag */}
      <div className="mt-2 space-y-2">
        <p
          className={[
            'text-xs leading-relaxed transition-colors duration-500 sm:text-sm',
            isActive ? 'text-ink/90' : 'text-ink-muted',
          ].join(' ')}
        >
          {stage.caption}
        </p>

        <div
          className={[
            'pt-1 transition-all duration-300 ease-out',
            isActive ? 'opacity-100 translate-x-0' : 'opacity-30 -translate-x-0.5',
          ].join(' ')}
        >
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">
            <span className="h-1 w-1 rounded-full bg-cyan" />
            {stage.codeTag}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
