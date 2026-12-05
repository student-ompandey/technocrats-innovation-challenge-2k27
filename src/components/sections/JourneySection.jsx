import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { CHALLENGE_INTRO } from '../../data/archiveData';
import { JourneyStageIllustration, RevealSection, SectionHeading } from '../ui';

const EASE_OUT = [0.22, 1, 0.36, 1];

function JourneyStageRow({
  stage,
  idx,
  isActive,
  isPassed,
  shouldReduceMotion,
  onSelect,
  onInViewActive,
}) {
  const rowRef = useRef(null);
  const inViewCenter = useInView(rowRef, { margin: '-40% 0px -42% 0px' });

  useEffect(() => {
    if (inViewCenter) {
      onInViewActive(idx);
    }
  }, [inViewCenter, idx, onInViewActive]);

  return (
    <motion.button
      ref={rowRef}
      type="button"
      onClick={() => onSelect(idx)}
      aria-current={isActive ? 'step' : undefined}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.42, delay: idx * 0.04, ease: EASE_OUT }
      }
      className={[
        'group relative w-full rounded-2xl border p-5 text-left transition-all duration-200 sm:p-6',
        isActive
          ? 'border-accent/45 bg-surface shadow-[0_12px_30px_-16px_rgba(232,90,27,0.22)]'
          : isPassed
            ? 'border-border-strong/75 bg-surface/90 hover:border-border-strong hover:bg-surface'
            : 'border-border bg-surface/65 hover:border-border-strong hover:bg-surface',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <span
            className={[
              'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-200',
              isActive
                ? 'bg-accent text-white'
                : isPassed
                  ? 'bg-accent-soft text-accent'
                  : 'bg-surface-soft text-ink-muted',
            ].join(' ')}
          >
            {stage.step}
          </span>
          <h3
            className={[
              'font-display text-lg font-bold transition-colors duration-200 sm:text-xl',
              isActive ? 'text-ink' : 'text-ink-muted group-hover:text-ink',
            ].join(' ')}
          >
            {stage.title}
          </h3>
        </div>

        <span
          className={[
            'rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-opacity duration-200',
            isActive
              ? 'bg-accent-soft text-accent opacity-100'
              : 'bg-surface-soft text-ink-subtle opacity-0 group-hover:opacity-100',
          ].join(' ')}
        >
          Phase {stage.step}
        </span>
      </div>

      <p
        className={[
          'mt-2.5 pl-11 text-sm leading-relaxed transition-colors duration-200',
          isActive ? 'text-ink-muted' : 'text-ink-subtle group-hover:text-ink-muted',
        ].join(' ')}
      >
        {stage.caption}
      </p>
    </motion.button>
  );
}

/**
 * JourneySection
 * Signature scroll-driven interactive storytelling across 5 stages:
 * Idea -> Team -> Build -> Present -> Innovate.
 * - Left: scroll-reactive vertical orange progress spine + 5 interactive stage rows.
 * - Right (desktop): sticky architectural visual panel showing live vector illustration per stage.
 * - Mobile: clean vertical stage list + fixed-height live illustration preview below (zero CLS).
 */
export function JourneySection() {
  const timelineRef = useRef(null);
  const lastIdxRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();
  const stages = CHALLENGE_INTRO.journeyStages;
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  const handleSelect = useCallback((idx) => {
    lastIdxRef.current = idx;
    setActiveIdx(idx);
  }, []);

  const handleInViewActive = useCallback((idx) => {
    if (idx !== lastIdxRef.current) {
      lastIdxRef.current = idx;
      setActiveIdx(idx);
    }
  }, []);

  const activeStage = stages[activeIdx] || stages[0];

  const visualPanel = (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-[0_18px_46px_-26px_rgba(18,19,22,0.16)] sm:p-7">
      <div className="flex items-center justify-between border-b border-border pb-3.5 text-xs">
        <span className="inline-flex items-center gap-2 font-semibold text-accent">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          Stage {activeStage.step} of 0{stages.length}
        </span>
        <span className="font-medium text-ink-subtle">{activeStage.title}</span>
      </div>

      <div className="mt-4 h-[215px] w-full sm:h-[245px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 0.28, ease: EASE_OUT }
            }
            className="h-full w-full"
          >
            <JourneyStageIllustration stageId={activeStage.id} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <div>
          <p className="font-display text-base font-bold text-ink">
            {activeStage.title}
          </p>
          <p className="text-xs text-ink-muted sm:text-sm">{activeStage.caption}</p>
        </div>

        <div className="flex items-center gap-1.5">
          {stages.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelect(idx)}
              aria-label={`Select stage ${s.step}: ${s.title}`}
              className={[
                'h-2 rounded-full transition-all duration-200',
                idx === activeIdx
                  ? 'w-6 bg-accent'
                  : 'w-2 bg-border-strong hover:bg-ink-subtle',
              ].join(' ')}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <RevealSection id="journey" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={CHALLENGE_INTRO.eyebrow}
          title={CHALLENGE_INTRO.heading}
          subtitle={CHALLENGE_INTRO.narrative}
          action={
            <div className="flex flex-wrap gap-2">
              {CHALLENGE_INTRO.verifiedTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          }
        />

        <div
          ref={timelineRef}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          {/* Left: Scroll-Animated Progress Spine + 5 Stage Cards */}
          <div className="relative flex gap-4 sm:gap-6 lg:col-span-6">
            <div
              aria-hidden="true"
              className="relative my-3 hidden w-1 shrink-0 overflow-hidden rounded-full bg-border sm:block"
            >
              <motion.div
                style={{
                  scaleY: shouldReduceMotion ? 1 : spineScaleY,
                  transformOrigin: '50% 0%',
                }}
                className="h-full w-full rounded-full bg-accent will-change-transform"
              />
            </div>

            <div className="flex-1 space-y-3.5 sm:space-y-4">
              {stages.map((stage, idx) => (
                <JourneyStageRow
                  key={stage.id}
                  stage={stage}
                  idx={idx}
                  isActive={idx === activeIdx}
                  isPassed={idx <= activeIdx}
                  shouldReduceMotion={shouldReduceMotion}
                  onSelect={handleSelect}
                  onInViewActive={handleInViewActive}
                />
              ))}
            </div>
          </div>

          {/* Right (Desktop Sticky) & Mobile Visual Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">{visualPanel}</div>
        </div>
      </div>
    </RevealSection>
  );
}
