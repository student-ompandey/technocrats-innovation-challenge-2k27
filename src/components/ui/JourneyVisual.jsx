import { useRef } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Check, Code2, Cpu, GitMerge, Lightbulb, Monitor } from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Stage 01 — IDEA
 * Scattered problem nodes gradually connect into a structured architectural blueprint.
 */
function IdeaVisual({ reduced }) {
  const nodes = [
    { x: 75, y: 70, label: 'PROBLEM' },
    { x: 245, y: 70, label: 'SCOPE' },
    { x: 75, y: 175, label: 'SPEC' },
    { x: 245, y: 175, label: 'ARCH' },
  ];

  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" fill="none">
      {/* Blueprint axes */}
      <rect
        x="52"
        y="48"
        width="216"
        height="148"
        stroke="rgba(34,211,238,0.18)"
        strokeDasharray="4 4"
      />
      {/* Connecting blueprint lines */}
      <motion.path
        d="M75 70 H245 V175 H75 Z M75 70 L245 175 M245 70 L75 175"
        stroke="rgba(34,211,238,0.55)"
        strokeWidth="1.2"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
      />
      {/* Central synthesized architecture node */}
      <motion.circle
        cx="160"
        cy="122"
        r="18"
        fill="rgba(34,211,238,0.12)"
        stroke="#22D3EE"
        strokeWidth="1.4"
        initial={reduced ? { scale: 1 } : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      />
      <text
        x="160"
        y="126"
        textAnchor="middle"
        fill="#F4F1EA"
        fontSize="8"
        fontFamily="JetBrains Mono, monospace"
      >
        IDEA
      </text>

      {nodes.map((n, idx) => (
        <motion.g
          key={n.label}
          initial={
            reduced
              ? { opacity: 1, x: 0, y: 0 }
              : { opacity: 0, x: idx % 2 === 0 ? -18 : 18, y: idx < 2 ? -12 : 12 }
          }
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT }}
        >
          <circle cx={n.x} cy={n.y} r="5" fill="#050505" stroke="#22D3EE" strokeWidth="1.4" />
          <text
            x={n.x}
            y={n.y < 120 ? n.y - 11 : n.y + 16}
            textAnchor="middle"
            fill="#8B8D98"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            {n.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

/**
 * Stage 02 — TEAM
 * Independent discipline nodes converge into one coordinated network hub.
 */
function TeamVisual({ reduced }) {
  const disciplines = [
    { x: 65, y: 65, label: 'DEV', color: '#22D3EE' },
    { x: 255, y: 65, label: 'DESIGN', color: '#8B5CF6' },
    { x: 65, y: 180, label: 'SYSTEMS', color: '#8B5CF6' },
    { x: 255, y: 180, label: 'DOMAIN', color: '#FF6B2B' },
  ];

  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" fill="none">
      {disciplines.map((d, idx) => (
        <motion.line
          key={`line-${d.label}`}
          x1={d.x}
          y1={d.y}
          x2="160"
          y2="122"
          stroke={d.color}
          strokeOpacity="0.55"
          strokeWidth="1.2"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_OUT }}
        />
      ))}

      {/* Coordinated central hub */}
      <motion.rect
        x="122"
        y="98"
        width="76"
        height="48"
        rx="2"
        fill="rgba(139,92,246,0.14)"
        stroke="#8B5CF6"
        strokeWidth="1.4"
        initial={reduced ? { scale: 1 } : { scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.25 }}
      />
      <text
        x="160"
        y="125"
        textAnchor="middle"
        fill="#F4F1EA"
        fontSize="8.5"
        fontFamily="JetBrains Mono, monospace"
      >
        SQUAD_MESH
      </text>

      {disciplines.map((d, idx) => (
        <motion.g
          key={d.label}
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.1 + idx * 0.08 }}
        >
          <rect
            x={d.x - 26}
            y={d.y - 12}
            width="52"
            height="24"
            rx="12"
            fill="#08090B"
            stroke={d.color}
            strokeWidth="1.2"
          />
          <text
            x={d.x}
            y={d.y + 3}
            textAnchor="middle"
            fill="#F4F1EA"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            {d.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

/**
 * Stage 03 — BUILD
 * High-energy live build environment with activating system modules, 36H telemetry, and code stream.
 */
function BuildVisual({ reduced }) {
  const modules = [
    { id: 'CORE_API', status: 'ACTIVE', tone: 'border-border-cyan text-cyan' },
    { id: 'UI_LAYER', status: 'SYNCED', tone: 'border-border-violet text-violet-bright' },
    { id: 'AI_MODEL', status: 'RUNNING', tone: 'border-border-cyan text-cyan' },
    { id: 'BUILD_36H', status: 'SHIP', tone: 'border-border-accent text-accent' },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-4 p-2 font-mono">
      <div className="flex items-center justify-between border-b border-border/80 pb-2 text-[10px] uppercase tracking-[0.18em]">
        <span className="flex items-center gap-2 text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          36H // ENGINEERING SPRINT
        </span>
        <span className="text-cyan">BUILD_ACTIVE</span>
      </div>

      {/* System modules */}
      <div className="grid grid-cols-2 gap-2.5">
        {modules.map((mod, idx) => (
          <motion.div
            key={mod.id}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.08, ease: EASE_OUT }}
            className={`border bg-bg/90 p-3 ${mod.tone}`}
          >
            <p className="text-[9px] text-ink-subtle">{mod.status}</p>
            <p className="mt-1 text-xs font-semibold text-ink">{mod.id}</p>
          </motion.div>
        ))}
      </div>

      {/* Brief code stream & 36H progress bar */}
      <div className="space-y-2 border-t border-border/80 pt-3 text-[10px] text-ink-muted">
        <p className="truncate text-cyan">&gt; git commit -m "prototype-36h-verified"</p>
        <div className="h-1 w-full overflow-hidden bg-white/10">
          <motion.div
            initial={reduced ? { width: '100%' } : { width: '15%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.4, ease: EASE_OUT }}
            className="h-full bg-gradient-to-r from-cyan via-violet to-accent"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Stage 04 — PRESENT
 * State transition from BUILD -> PROTOTYPE -> LIVE DEMO -> EVALUATION.
 */
function PresentVisual({ reduced }) {
  const steps = ['BUILD', 'PROTOTYPE', 'LIVE DEMO', 'EVALUATION'];

  return (
    <div className="flex h-full flex-col justify-between gap-4 p-2">
      <div className="flex items-center justify-between border-b border-border/80 pb-2 font-mono text-[10px] uppercase tracking-[0.18em]">
        <span className="text-cyan">STATE // PRESENT</span>
        <span className="text-ink-muted">JURY_INSPECTION</span>
      </div>

      {/* Vertical progression chain */}
      <div className="space-y-2">
        {steps.map((label, idx) => {
          const isFocus = idx >= 2;
          return (
            <motion.div
              key={label}
              initial={reduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.09, ease: EASE_OUT }}
              className={[
                'flex items-center justify-between border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em]',
                isFocus
                  ? 'border-border-cyan bg-cyan-dim text-ink'
                  : 'border-border bg-bg/80 text-ink-muted',
              ].join(' ')}
            >
              <span>{label}</span>
              <Check
                className={[
                  'h-3.5 w-3.5',
                  isFocus ? 'text-cyan' : 'text-ink-subtle',
                ].join(' ')}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Stage 05 — INNOVATE
 * Original IDEA node at center expanding outward into a lasting connected network.
 */
function InnovateVisual({ reduced }) {
  const outer = [
    { x: 60, y: 58, label: 'SYSTEM' },
    { x: 260, y: 58, label: 'IMPACT' },
    { x: 42, y: 130, label: '2K26' },
    { x: 278, y: 130, label: '2K27' },
    { x: 78, y: 196, label: 'SCALE' },
    { x: 242, y: 196, label: 'LEGACY' },
  ];

  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" fill="none">
      {outer.map((node, idx) => (
        <motion.line
          key={`out-${node.label}`}
          x1="160"
          y1="122"
          x2={node.x}
          y2={node.y}
          stroke="rgba(34,211,238,0.45)"
          strokeWidth="1.1"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: idx * 0.06, ease: EASE_OUT }}
        />
      ))}

      {/* Subtle outward confirmation ring */}
      <motion.circle
        cx="160"
        cy="122"
        r="54"
        stroke="rgba(139,92,246,0.3)"
        strokeDasharray="3 5"
        initial={reduced ? { scale: 1 } : { scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />

      {/* Original IDEA core preserved at the center */}
      <circle
        cx="160"
        cy="122"
        r="22"
        fill="rgba(255,107,43,0.14)"
        stroke="#FF6B2B"
        strokeWidth="1.5"
      />
      <text
        x="160"
        y="125"
        textAnchor="middle"
        fill="#F4F1EA"
        fontSize="8.5"
        fontFamily="JetBrains Mono, monospace"
      >
        IDEA
      </text>

      {outer.map((node, idx) => (
        <motion.g
          key={node.label}
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.2 + idx * 0.06 }}
        >
          <circle cx={node.x} cy={node.y} r="4.5" fill="#050505" stroke="#22D3EE" strokeWidth="1.3" />
          <text
            x={node.x}
            y={node.y < 122 ? node.y - 10 : node.y + 15}
            textAnchor="middle"
            fill="#8B8D98"
            fontSize="7.5"
            fontFamily="JetBrains Mono, monospace"
          >
            {node.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

const STAGE_ICONS = {
  idea: Lightbulb,
  team: GitMerge,
  build: Code2,
  present: Monitor,
  innovate: Cpu,
};

/**
 * JourneyVisual
 * Sticky visual stage display that smoothly transitions between bespoke technical
 * diagrams for IDEA, TEAM, BUILD, PRESENT, and INNOVATE.
 */
export function JourneyVisual({ stage, compact = false }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.05 });
  const shouldReduceMotion = useReducedMotion();
  if (!stage) return null;

  const Icon = STAGE_ICONS[stage.id] || Cpu;

  const renderCanvas = () => {
    switch (stage.id) {
      case 'idea':
        return <IdeaVisual reduced={shouldReduceMotion} />;
      case 'team':
        return <TeamVisual reduced={shouldReduceMotion} />;
      case 'build':
        return <BuildVisual reduced={shouldReduceMotion} />;
      case 'present':
        return <PresentVisual reduced={shouldReduceMotion} />;
      case 'innovate':
        return <InnovateVisual reduced={shouldReduceMotion} />;
      default:
        return <IdeaVisual reduced={shouldReduceMotion} />;
    }
  };

  return (
    <div ref={containerRef} className="relative overflow-hidden border border-border-strong bg-surface/94 p-5 sm:p-6">
      {/* Subtle architectural corner markers */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-cyan"
      />
      <span
        aria-hidden="true"
        className="absolute right-0 bottom-0 h-2.5 w-2.5 border-b border-r border-accent"
      />

      {/* Subtle scan line (paused off-screen) */}
      {!shouldReduceMotion && isInView && (
        <motion.div
          aria-hidden="true"
          animate={{ y: ['0%', '100%'], opacity: [0, 0.24, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
        />
      )}

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-border/80 pb-3">
        <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">
          <Icon className="h-3.5 w-3.5 text-accent" />
          <span>{stage.codeTag}</span>
        </div>
        <span className="font-display text-xl font-bold text-white/25">
          {stage.step}
        </span>
      </div>

      {/* Smooth stage-to-stage visual transition (~480ms) */}
      <div className={compact ? 'mt-3 h-[210px]' : 'mt-4 h-[260px] sm:h-[290px]'}>
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.48, ease: EASE_OUT }}
            className="h-full w-full"
          >
            {renderCanvas()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer readout */}
      <div className="mt-3 flex items-center justify-between border-t border-border/80 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
        <span>
          {stage.step} — {stage.title}
        </span>
        <span className="text-ink-subtle">{stage.caption}</span>
      </div>
    </div>
  );
}
