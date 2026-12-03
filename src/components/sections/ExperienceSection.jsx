import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { EXPERIENCE_DATA } from '../../data/archiveData';
import {
  AnimatedText,
  ExperienceVisual,
  RevealSection,
  TechnicalLabel,
} from '../ui';

/**
 * ExperienceSection (Section 02 — THE EXPERIENCE)
 * Asymmetric editorial layout pairing oversized "36H / 36 HOURS OF BUILDING."
 * typography with the interactive layered ExperienceVisual workspace and a
 * bottom data-line transition into Stats.
 */
export function ExperienceSection() {
  const sectionRef = useRef(null);
  const lastStateRef = useRef(0);
  const manualOverrideRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();
  const [activeState, setActiveState] = useState(0);

  const states = EXPERIENCE_DATA.states;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 72%', 'end 45%'],
  });

  const leftParallaxY = useTransform(scrollYProgress, [0, 1], [12, -16]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (manualOverrideRef.current) return;
    const next = Math.min(
      states.length - 1,
      Math.max(0, Math.floor(latest * states.length))
    );
    if (next !== lastStateRef.current) {
      lastStateRef.current = next;
      setActiveState(next);
    }
  });

  const handleSelectState = (idx) => {
    manualOverrideRef.current = true;
    lastStateRef.current = idx;
    setActiveState(idx);
  };

  return (
    <RevealSection
      id="experience"
      className="relative overflow-x-clip border-t border-border pt-16 pb-0 sm:pt-24 lg:pt-28"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(34,211,238,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div
        ref={sectionRef}
        className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* LEFT: Oversized Editorial Typography */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: leftParallaxY }}
            className="lg:col-span-5 will-change-transform"
          >
            <TechnicalLabel code={EXPERIENCE_DATA.index} variant="cyan">
              {EXPERIENCE_DATA.kicker}
            </TechnicalLabel>

            {/* Monumental 36H Marker */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
              }
              className="mt-6 flex items-baseline gap-3"
            >
              <span className="font-display text-6xl font-bold leading-none tracking-[-0.04em] text-cyan sm:text-7xl lg:text-8xl">
                {EXPERIENCE_DATA.durationHero}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                // NATIONAL SPRINT
              </span>
            </motion.div>

            <AnimatedText
              as="h2"
              lines={EXPERIENCE_DATA.headingLines.map((line, idx) => ({
                text: line,
                className: idx === 1 ? 'text-ink-muted' : 'text-ink',
              }))}
              className="mt-3 font-display text-[clamp(2rem,6.5vw,3.75rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em]"
            />

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
              {EXPERIENCE_DATA.narrative}
            </p>

            {/* Approved Verified Activities */}
            <div className="mt-6 flex flex-wrap gap-2">
              {EXPERIENCE_DATA.approvedActivities.map((item) => (
                <span
                  key={item}
                  className="border border-border bg-surface/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-muted sm:text-[10px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Interactive Layered Technical Workspace */}
          <div className="lg:col-span-7">
            <ExperienceVisual
              states={states}
              modules={EXPERIENCE_DATA.modules}
              activeStateIndex={activeState}
              onSelectState={handleSelectState}
            />
          </div>
        </div>

        {/* Seamless Data-Line Transition Bridge into Stats */}
        <div
          aria-hidden="true"
          className="mt-16 flex flex-col items-center sm:mt-20"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-subtle">
            DATA_STREAM // IMPACT_METRICS
          </span>
          <div className="relative mt-3 h-14 w-px overflow-hidden bg-border">
            {!shouldReduceMotion && (
              <motion.span
                animate={{ y: ['-100%', '220%'] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="block h-6 w-px bg-gradient-to-b from-transparent via-cyan to-transparent"
              />
            )}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
