import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { TIMELINE_DATA } from '../../data/archiveData';
import { RevealSection, SectionHeading } from '../ui';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * TimelineSection
 * Editorial chronology list featuring a scroll-driven vertical progress spine,
 * discrete active milestone highlighting, and staggered directional entrances.
 */
export function TimelineSection() {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const lastActiveRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 68%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.45,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = TIMELINE_DATA.stages.length;
    const nextIdx = Math.min(count - 1, Math.max(0, Math.floor(latest * count)));
    if (nextIdx !== lastActiveRef.current) {
      lastActiveRef.current = nextIdx;
      setActiveIdx(nextIdx);
    }
  });

  return (
    <RevealSection
      id="timeline"
      className="border-t border-border bg-surface-soft/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={TIMELINE_DATA.eyebrow}
              title={TIMELINE_DATA.heading}
              subtitle={TIMELINE_DATA.subtitle}
            />

            <div className="mt-6 hidden items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted lg:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>
                Stage {TIMELINE_DATA.stages[activeIdx]?.step} •{' '}
                {TIMELINE_DATA.stages[activeIdx]?.window}
              </span>
            </div>
          </div>

          <div ref={trackRef} className="relative lg:col-span-8">
            {/* Static base track */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-4 left-0 hidden w-0.5 rounded-full bg-border sm:block"
            />
            {/* Scroll-linked orange progress line */}
            <motion.span
              aria-hidden="true"
              style={{
                scaleY: shouldReduceMotion ? 1 : spineScaleY,
                transformOrigin: '50% 0%',
              }}
              className="pointer-events-none absolute top-4 bottom-4 left-0 hidden w-0.5 rounded-full bg-accent sm:block will-change-transform"
            />

            <ol className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface sm:ml-5">
              {TIMELINE_DATA.stages.map((stage, idx) => {
                const isActive = idx === activeIdx;
                const isReached = idx <= activeIdx;
                return (
                  <motion.li
                    key={stage.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: idx % 2 === 0 ? -12 : 12 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.42, delay: idx * 0.05, ease: EASE_OUT }
                    }
                    onMouseEnter={() => {
                      lastActiveRef.current = idx;
                      setActiveIdx(idx);
                    }}
                    className={`relative flex flex-col gap-3 p-5 transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
                      isActive ? 'bg-accent/[0.04]' : 'hover:bg-bg/50'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-200 ${
                          isActive
                            ? 'bg-accent text-white shadow-[0_6px_16px_-6px_rgba(232,90,27,0.7)]'
                            : isReached
                              ? 'bg-accent-soft text-accent'
                              : 'bg-surface-soft text-ink-muted'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                          {stage.title}
                        </h3>
                        <p className="mt-1 text-sm text-ink-muted">{stage.detail}</p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 self-start rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-200 sm:self-center ${
                        isActive
                          ? 'border-accent/40 bg-accent-soft text-accent'
                          : 'border-border bg-bg text-ink-muted'
                      }`}
                    >
                      {stage.window}
                    </span>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
