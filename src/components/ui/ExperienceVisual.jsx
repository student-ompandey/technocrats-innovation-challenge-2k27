import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Code2, Cpu, GitBranch, Music, Terminal } from 'lucide-react';
import { InteractiveSurface } from './InteractiveSurface';

const MODULE_ICONS = {
  'team-build': GitBranch,
  'rapid-eng': Terminal,
  mentorship: Cpu,
  relaxation: Music,
};

const TONE_MAP = {
  cyan: {
    border: 'border-border-cyan',
    icon: 'text-cyan',
    dot: 'bg-cyan',
    glow: 'rgba(34, 211, 238, 0.14)',
  },
  violet: {
    border: 'border-border-violet',
    icon: 'text-violet-bright',
    dot: 'bg-violet',
    glow: 'rgba(139, 92, 246, 0.16)',
  },
  accent: {
    border: 'border-border-accent',
    icon: 'text-accent',
    dot: 'bg-accent',
    glow: 'rgba(255, 107, 43, 0.15)',
  },
};

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * ExperienceVisual
 * Layered abstract technical workspace showing the 5-state engineering pipeline
 * (IDEA -> ARCHITECTURE -> BUILD -> TEST -> DEMO) and active hackathon modules.
 */
export function ExperienceVisual({
  states = [],
  modules = [],
  activeStateIndex = 2,
  onSelectState,
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.05 });
  const shouldReduceMotion = useReducedMotion();
  const [hoveredModule, setHoveredModule] = useState(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.5 });

  const layerShiftX = useTransform(springX, (v) => v * 0.7);
  const layerShiftY = useTransform(springY, (v) => v * 0.7);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * -12);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * -8);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const currentState = states[activeStateIndex] || states[0];

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        shouldReduceMotion ? { duration: 0 } : { duration: 0.75, ease: EASE_OUT }
      }
      className="relative overflow-hidden border border-border-strong bg-surface/94 p-4 sm:p-6"
    >
      {/* Subtle animated scan line (paused off-screen) */}
      {!shouldReduceMotion && isInView && (
        <motion.div
          aria-hidden="true"
          animate={{ y: ['0%', '100%'], opacity: [0, 0.25, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
        />
      )}

      {/* Architectural corner brackets */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-cyan"
      />
      <span
        aria-hidden="true"
        className="absolute right-0 bottom-0 h-2.5 w-2.5 border-b border-r border-accent"
      />

      {/* Top System Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3 font-mono text-[10px] uppercase tracking-[0.2em]">
        <span className="flex items-center gap-2 text-cyan">
          <Code2 className="h-3.5 w-3.5" />
          36H_RUNTIME // 3-DAY STRUCTURE
        </span>
        <span className="text-ink-subtle">{currentState?.status}</span>
      </div>

      {/* 5-State Engineering Pipeline: IDEA -> ARCHITECTURE -> BUILD -> TEST -> DEMO */}
      <div className="relative mt-5">
        <div
          aria-hidden="true"
          className="absolute top-3.5 right-4 left-4 hidden h-px bg-border sm:block"
        />
        {!shouldReduceMotion && isInView && (
          <motion.span
            aria-hidden="true"
            animate={{ left: ['4%', '92%'], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-[13px] hidden h-[3px] w-10 rounded-full bg-gradient-to-r from-transparent via-cyan to-transparent sm:block"
          />
        )}

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {states.map((state, idx) => {
            const isActive = idx === activeStateIndex;
            const isPast = idx < activeStateIndex;

            return (
              <button
                key={state.id}
                type="button"
                onClick={() => onSelectState?.(idx)}
                onMouseEnter={() => onSelectState?.(idx)}
                data-cursor="interactive"
                className={[
                  'relative flex flex-col items-start border px-3 py-2.5 text-left transition-all duration-250 ease-out md:hover:-translate-y-0.5 active:scale-[0.98]',
                  isActive
                    ? 'border-border-cyan bg-surface-elevated text-ink shadow-[0_0_20px_rgba(34,211,238,0.12)]'
                    : isPast
                    ? 'border-border bg-bg/90 text-ink-muted md:hover:border-border-strong'
                    : 'border-border/60 bg-bg/60 text-ink-subtle md:hover:border-border',
                ].join(' ')}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={[
                      'font-mono text-[9px] uppercase tracking-[0.18em]',
                      isActive ? 'text-cyan' : 'text-ink-subtle',
                    ].join(' ')}
                  >
                    {state.step}
                  </span>
                  <span
                    className={[
                      'h-1.5 w-1.5 rounded-full',
                      isActive
                        ? 'bg-accent'
                        : isPast
                        ? 'bg-cyan/60'
                        : 'bg-white/15',
                    ].join(' ')}
                  />
                </div>
                <span className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px]">
                  {state.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Terminal State Readout */}
      <div className="mt-4 border border-border bg-bg/90 px-3.5 py-2.5 font-mono text-[10px] sm:text-[11px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentState?.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="truncate text-cyan">
              <span className="text-accent">&gt; </span>
              {currentState?.snippet}
            </span>
            <span className="text-[10px] text-ink-muted">
              {currentState?.summary}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Layered Architecture Modules */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: layerShiftX, y: layerShiftY }}
        className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 will-change-transform"
      >
        {modules.map((mod, idx) => {
          const Icon = MODULE_ICONS[mod.id] || Terminal;
          const tone = TONE_MAP[mod.tone] || TONE_MAP.cyan;
          const isHovered = hoveredModule === mod.id;

          return (
            <InteractiveSurface
              key={mod.id}
              tilt={3.2}
              lift={-3}
              glowColor={tone.glow}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 0.15 + idx * 0.08, ease: EASE_OUT }
              }
              onMouseEnter={() => setHoveredModule(mod.id)}
              onMouseLeave={() => setHoveredModule(null)}
              data-cursor="interactive"
              className={[
                'group border bg-bg/85 p-4',
                isHovered ? tone.border : 'border-border md:hover:border-border-strong',
              ].join(' ')}
            >
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-subtle">
                  {mod.code}
                </span>
                <Icon className={`h-3.5 w-3.5 transition-transform duration-300 md:group-hover:scale-110 ${tone.icon}`} />
              </div>

              <h3 className="relative z-10 mt-2.5 font-display text-base font-bold uppercase tracking-tight text-ink sm:text-lg">
                {mod.title}
              </h3>

              <p className="relative z-10 mt-1 text-xs leading-relaxed text-ink-muted">
                {mod.detail}
              </p>

              <div className="relative z-10 mt-3 flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[9px] uppercase tracking-[0.18em]">
                <span className="text-ink-subtle">STATUS</span>
                <span className="flex items-center gap-1.5 text-ink/90">
                  <span className={`h-1 w-1 rounded-full ${tone.dot}`} />
                  {mod.metric}
                </span>
              </div>
            </InteractiveSurface>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
