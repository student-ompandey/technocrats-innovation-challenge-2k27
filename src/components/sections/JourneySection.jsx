import { useCallback, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { CHALLENGE_INTRO } from '../../data/archiveData';
import {
  AnimatedText,
  JourneyPath,
  JourneyStage,
  JourneyVisual,
  RevealSection,
  TechnicalLabel,
} from '../ui';

/**
 * JourneySection (Section 01 — THE JOURNEY)
 * Scroll-driven 01–05 hackathon evolution (IDEA -> TEAM -> BUILD -> PRESENT -> INNOVATE)
 * with central animated SVG/CSS spine, discrete scroll-triggered stage activation,
 * sticky desktop technical visual, and dedicated vertical mobile composition.
 */
export function JourneySection() {
  const journeyRef = useRef(null);
  const lastStageRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const stages = CHALLENGE_INTRO.journeyStages;

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ['start 62%', 'end 62%'],
  });

  const bgShiftY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  // Only trigger React state update when crossing into a new discrete stage (0..4)
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const next = Math.min(
      stages.length - 1,
      Math.max(0, Math.floor(latest * stages.length))
    );
    if (next !== lastStageRef.current) {
      lastStageRef.current = next;
      setActiveIndex(next);
    }
  });

  const handleSelectStage = useCallback((idx) => {
    lastStageRef.current = idx;
    setActiveIndex(idx);
  }, []);

  const handleMobileInView = useCallback((idx) => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) return;
    if (idx !== lastStageRef.current) {
      lastStageRef.current = idx;
      setActiveIndex(idx);
    }
  }, []);

  const activeStage = stages[activeIndex] || stages[0];

  return (
    <RevealSection
      id="intro"
      className="relative overflow-x-clip border-t border-border py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.06) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        {/* Section Entrance Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-border/80 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <TechnicalLabel code={CHALLENGE_INTRO.index} variant="cyan">
              {CHALLENGE_INTRO.kicker}
            </TechnicalLabel>

            <AnimatedText
              as="h2"
              lines={CHALLENGE_INTRO.statementLines.map((text, idx) => ({
                text,
                className: idx === 1 ? 'text-cyan' : 'text-ink',
              }))}
              className="mt-5 font-display text-[clamp(2.2rem,8vw,4.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em]"
            />
          </div>

          <div className="space-y-4 lg:col-span-7 lg:pl-8">
            <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base lg:text-lg">
              {CHALLENGE_INTRO.narrative}
            </p>
            <div className="flex flex-wrap gap-2">
              {CHALLENGE_INTRO.verifiedTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll-Driven Connected Journey */}
        <div ref={journeyRef} className="relative mt-12 lg:mt-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* LEFT / SPINE + STAGES */}
            <div className="flex items-stretch gap-4 sm:gap-6 lg:col-span-6">
              <JourneyPath
                progress={scrollYProgress}
                activeIndex={activeIndex}
                total={stages.length}
              />

              <div className="flex-1 space-y-6 sm:space-y-8 lg:space-y-12">
                {stages.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  const isReached = idx <= activeIndex;

                  return (
                    <div key={stage.id} className="space-y-4">
                      <JourneyStage
                        stage={stage}
                        index={idx}
                        isActive={isActive}
                        isReached={isReached}
                        onSelect={handleSelectStage}
                        onInViewActive={handleMobileInView}
                      />

                      {/* Mobile/Tablet inline compact visual for active stage */}
                      <div className="lg:hidden">
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={
                                shouldReduceMotion
                                  ? { opacity: 1 }
                                  : { opacity: 0, height: 0 }
                              }
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0, height: 0 }
                              }
                              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <JourneyVisual stage={stage} compact />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT (Desktop): Sticky Stage Visualization */}
            <div className="hidden lg:col-span-6 lg:block lg:sticky lg:top-28">
              <motion.div
                style={shouldReduceMotion ? undefined : { y: bgShiftY }}
                className="space-y-4 will-change-transform"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  <span className="flex items-center gap-2 text-cyan">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                    ACTIVE_STAGE // {activeStage.step} OF 0{stages.length}
                  </span>
                  <span className="text-ink-subtle">SCROLL TO ADVANCE</span>
                </div>

                <JourneyVisual stage={activeStage} />

                {/* Quick stage pill indicator bar */}
                <div className="grid grid-cols-5 gap-2 pt-1">
                  {stages.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleSelectStage(idx)}
                      className={[
                        'h-1 transition-all duration-300',
                        idx === activeIndex
                          ? 'bg-cyan'
                          : idx < activeIndex
                          ? 'bg-cyan/40'
                          : 'bg-border hover:bg-border-strong',
                      ].join(' ')}
                      aria-label={`Jump to stage ${s.step} ${s.title}`}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
