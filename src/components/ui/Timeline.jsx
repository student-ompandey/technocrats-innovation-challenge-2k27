import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

/**
 * Timeline
 * Scroll-reactive chronology where the vertical spine draws on scroll, active
 * nodes emit a subtle pulse, and milestones enter from alternating sides on desktop.
 */
export function Timeline({ stages = [] }) {
  const containerRef = useRef(null);
  const lastReachedRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();
  const [reachedIndex, setReachedIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 72%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (stages.length === 0) return;
    const idx = Math.min(
      stages.length - 1,
      Math.max(0, Math.floor(latest * stages.length))
    );
    if (idx !== lastReachedRef.current) {
      lastReachedRef.current = idx;
      setReachedIndex(idx);
    }
  });

  return (
    <div ref={containerRef} className="relative pl-8 sm:pl-12">
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-2.5 w-px bg-border sm:left-4"
      />

      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? { scaleY: 1, transformOrigin: '50% 0%' }
            : { scaleY: lineScaleY, transformOrigin: '50% 0%' }
        }
        className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-cyan via-violet to-accent sm:left-4"
      />

      <ol className="space-y-8 sm:space-y-10">
        {stages.map((stage, idx) => {
          const isReached = idx <= reachedIndex;
          const isCurrent = idx === reachedIndex;
          const slideX = idx % 2 === 0 ? -18 : 18;

          return (
            <motion.li
              key={stage.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: slideX }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.6,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="group relative border-b border-border/60 pb-7 transition-transform duration-300 ease-out md:hover:translate-x-1 last:border-b-0 last:pb-0"
            >
              {/* Milestone node with active pulse */}
              <span
                aria-hidden="true"
                className={[
                  'absolute -left-[27px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border transition-all duration-300 sm:-left-[39px]',
                  isReached
                    ? 'border-cyan bg-cyan/20 scale-110 shadow-[0_0_12px_rgba(34,211,238,0.6)]'
                    : 'border-border-strong bg-bg',
                ].join(' ')}
              >
                {isCurrent && !shouldReduceMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                )}
                <span
                  className={[
                    'relative h-1 w-1 rounded-full transition-colors',
                    isReached ? 'bg-cyan' : 'bg-ink-subtle',
                  ].join(' ')}
                />
              </span>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                <div className="sm:col-span-4 space-y-1 font-mono text-[11px] uppercase tracking-[0.18em]">
                  <div className="flex items-center gap-2.5">
                    <span className={isReached ? 'text-cyan' : 'text-ink-subtle'}>
                      {stage.step}
                    </span>
                    <span className="text-ink-muted">{stage.window}</span>
                  </div>
                  {stage.meta && (
                    <p className="text-[9px] text-ink-subtle">{stage.meta}</p>
                  )}
                </div>

                <h3
                  className={[
                    'sm:col-span-4 font-display text-2xl font-bold uppercase tracking-tight transition-colors duration-300 sm:text-3xl',
                    isReached
                      ? 'text-ink'
                      : 'text-ink-muted group-hover:text-ink',
                  ].join(' ')}
                >
                  {stage.title}
                </h3>

                <p className="sm:col-span-4 text-sm leading-relaxed text-ink-muted">
                  {stage.detail}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
