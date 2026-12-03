import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Cpu, Lightbulb, Monitor, Terminal, Users } from 'lucide-react';
import { CHALLENGE_INTRO } from '../../data/archiveData';
import { AnimatedText, RevealSection, TechArchitectureVisual } from '../ui';

const STAGE_ICONS = {
  idea: Lightbulb,
  team: Users,
  build: Terminal,
  present: Monitor,
  innovate: Cpu,
};

/**
 * PastHackathonIntro (Section 01 — THE CHALLENGE)
 * Progressive text reveal with subtle horizontal scroll parallax, an animated
 * 5-stage journey line with traveling light pulse, and the TechArchitectureVisual.
 */
export function PastHackathonIntro() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [userSelected, setUserSelected] = useState(false);

  const stages = CHALLENGE_INTRO.journeyStages;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 55%'],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const statementX = useTransform(scrollYProgress, [0, 1], [-10, 14]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (userSelected) return;
    const computed = Math.min(
      stages.length - 1,
      Math.max(0, Math.floor(latest * stages.length))
    );
    setActiveIdx(computed);
  });

  return (
    <RevealSection
      id="intro"
      className="relative overflow-hidden border-t border-border py-14 sm:py-20 lg:py-24"
    >
      {/* Slowly moving local technical grid layer */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { x: [0, 48] }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 24, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
        }
        className="pointer-events-none absolute -inset-x-12 inset-y-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(34,211,238,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div
        ref={sectionRef}
        className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12"
      >
        {/* Top Technical Meta Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-subtle">
          <span className="flex items-center gap-2 text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {CHALLENGE_INTRO.kicker}
          </span>
          <span>SYS_ARCHIVE // 03—05 APR 2026</span>
        </div>

        {/* Statement & Section Index */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <div className="font-display text-6xl font-bold leading-none tracking-[-0.04em] text-white/[0.08] sm:text-8xl lg:text-[7.5rem]">
              {CHALLENGE_INTRO.index}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {CHALLENGE_INTRO.verifiedTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface/85 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ink-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <motion.div
            style={shouldReduceMotion ? undefined : { x: statementX }}
            className="lg:col-span-9 will-change-transform"
          >
            <AnimatedText
              as="h2"
              lines={CHALLENGE_INTRO.statementLines.map((text, idx) => ({
                text,
                className: idx === 1 ? 'text-cyan' : 'text-ink',
              }))}
              className="font-display text-[clamp(1.65rem,5.2vw,3.4rem)] font-bold uppercase leading-[1.02] tracking-[-0.03em]"
            />

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base lg:text-lg">
              {CHALLENGE_INTRO.narrative}
            </p>
          </motion.div>
        </div>

        {/* DESKTOP: Animated 5-Stage Connected Journey with Light Pulse */}
        <div className="mt-12 hidden lg:block">
          <div className="relative pt-4">
            {/* Base track */}
            <div
              aria-hidden="true"
              className="absolute top-[3.1rem] right-0 left-0 h-px bg-border"
            />

            {/* Scroll-drawn progress line */}
            <motion.div
              aria-hidden="true"
              style={
                shouldReduceMotion
                  ? { scaleX: 1, transformOrigin: '0% 50%' }
                  : { scaleX: lineProgress, transformOrigin: '0% 50%' }
              }
              className="absolute top-[3.1rem] right-0 left-0 h-px bg-gradient-to-r from-cyan via-violet to-accent"
            />

            {/* Traveling light pulse along the connecting line */}
            {!shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ left: ['0%', '98%'], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-[2.95rem] h-1.5 w-8 rounded-full bg-gradient-to-r from-transparent via-cyan-bright to-transparent blur-[1px]"
              />
            )}

            <div className="relative grid grid-cols-5 gap-4">
              {stages.map((stage, idx) => {
                const isActive = idx === activeIdx;
                const isReached = idx <= activeIdx;
                const Icon = STAGE_ICONS[stage.id] || Terminal;

                return (
                  <motion.button
                    key={stage.id}
                    type="button"
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -3 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    onMouseEnter={() => {
                      setUserSelected(true);
                      setActiveIdx(idx);
                    }}
                    onClick={() => {
                      setUserSelected(true);
                      setActiveIdx(idx);
                    }}
                    data-cursor="interactive"
                    className={[
                      'group relative flex flex-col items-start border p-4 text-left transition-colors duration-300 focus-visible:outline-none',
                      isActive
                        ? 'border-border-cyan bg-surface-elevated/90 shadow-[0_0_24px_rgba(34,211,238,0.12)]'
                        : 'border-transparent bg-surface/40 hover:border-border-strong hover:bg-surface/80',
                    ].join(' ')}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={[
                          'font-display font-bold leading-none transition-all duration-300',
                          isActive
                            ? 'text-3xl text-cyan'
                            : isReached
                            ? 'text-2xl text-ink'
                            : 'text-2xl text-ink-subtle group-hover:text-ink-muted',
                        ].join(' ')}
                      >
                        {stage.step}
                      </span>
                      <Icon
                        className={[
                          'h-4 w-4 transition-colors duration-300',
                          isActive
                            ? 'text-accent'
                            : 'text-ink-subtle group-hover:text-cyan',
                        ].join(' ')}
                      />
                    </div>

                    {/* Node dot aligned on the line */}
                    <span
                      aria-hidden="true"
                      className={[
                        'mt-3.5 flex h-3 w-3 items-center justify-center rounded-full border transition-all duration-300',
                        isActive
                          ? 'scale-125 border-cyan bg-cyan/25 shadow-[0_0_14px_rgba(34,211,238,0.75)]'
                          : isReached
                          ? 'border-cyan/60 bg-bg'
                          : 'border-border-strong bg-bg',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'h-1 w-1 rounded-full',
                          isActive ? 'bg-cyan' : 'bg-ink-subtle',
                        ].join(' ')}
                      />
                    </span>

                    <span
                      className={[
                        'mt-4 font-display text-xl font-bold uppercase tracking-tight transition-colors',
                        isActive ? 'text-ink' : 'text-ink-muted group-hover:text-ink',
                      ].join(' ')}
                    >
                      {stage.title}
                    </span>

                    <p
                      className={[
                        'mt-1.5 text-xs leading-relaxed transition-all duration-300',
                        isActive
                          ? 'text-ink/85 opacity-100'
                          : 'text-ink-subtle opacity-75 group-hover:text-ink-muted group-hover:opacity-100',
                      ].join(' ')}
                    >
                      {stage.caption}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET: Clean Vertical Connected Timeline */}
        <div className="relative mt-10 pl-7 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2 w-px bg-gradient-to-b from-cyan via-violet to-accent opacity-65"
          />

          <div className="space-y-5">
            {stages.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.id] || Terminal;
              return (
                <motion.div
                  key={stage.id}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -12 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.45, delay: idx * 0.05 }
                  }
                  className="relative border border-border bg-surface/85 p-4 sm:p-5"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-5 flex h-3 w-3 items-center justify-center rounded-full border border-cyan bg-bg"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  </span>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-2xl font-bold text-cyan">
                        {stage.step}
                      </span>
                      <h3 className="font-display text-lg font-bold uppercase text-ink sm:text-xl">
                        {stage.title}
                      </h3>
                    </div>
                    <Icon className="h-4 w-4 text-accent" />
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {stage.caption}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Technology Architecture Flow Visual: BUILDING TECHNOLOGY -> COLLABORATION -> INNOVATION */}
        <div className="mt-12">
          <TechArchitectureVisual />
        </div>
      </div>
    </RevealSection>
  );
}
