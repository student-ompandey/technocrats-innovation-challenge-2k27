import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Cpu, Lightbulb, Monitor, Terminal, Users } from 'lucide-react';

const STAGE_ICONS = {
  idea: Lightbulb,
  team: Users,
  build: Terminal,
  present: Monitor,
  innovate: Cpu,
};

const STAGE_ACCENTS = {
  idea: 'rgba(34, 211, 238, 0.2)',
  team: 'rgba(139, 92, 246, 0.22)',
  build: 'rgba(255, 107, 43, 0.2)',
  present: 'rgba(34, 211, 238, 0.22)',
  innovate: 'rgba(139, 92, 246, 0.24)',
};

/**
 * InteractiveStage
 * Dedicated stage visual display for the 5-step hackathon journey.
 */
export function InteractiveStage({ stage }) {
  const shouldReduceMotion = useReducedMotion();
  if (!stage) return null;

  const Icon = STAGE_ICONS[stage.id] || Terminal;
  const glow = STAGE_ACCENTS[stage.id] || STAGE_ACCENTS.idea;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={stage.id}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden border border-border-strong bg-surface/90 p-6 sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 85% 25%, ${glow} 0%, transparent 65%)`,
          }}
        />

        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">
              {stage.codeTag}
            </span>
            <div className="flex items-baseline gap-4">
              <span className="font-display text-4xl font-bold text-accent sm:text-5xl">
                {stage.step}
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-ink sm:text-3xl">
                {stage.title} — {stage.subtitle}
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
              {stage.caption}
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-border-cyan bg-cyan-dim">
            <Icon className="h-7 w-7 text-cyan" strokeWidth={1.6} />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
