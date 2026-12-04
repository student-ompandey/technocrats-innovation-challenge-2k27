import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Code2, Cpu, Lightbulb, Rocket, Terminal, Users } from 'lucide-react';
import { HERO_DATA } from '../../data/heroData';

const NODE_ICONS = {
  tech: Cpu,
  idea: Lightbulb,
  code: Code2,
  ai: Terminal,
  team: Users,
  product: Rocket,
};

const EDGES = [
  ['tech', 'idea'],
  ['tech', 'code'],
  ['tech', 'ai'],
  ['tech', 'team'],
  ['tech', 'product'],
  ['idea', 'code'],
  ['code', 'ai'],
  ['ai', 'product'],
  ['product', 'team'],
  ['team', 'idea'],
];

// Orthogonal circuit-trace wireframe paths in the background layer
const CIRCUIT_TRACES = [
  'M 24 68 H 92 L 116 92 H 170',
  'M 376 82 H 310 L 288 104 H 240',
  'M 32 308 H 104 L 128 284 H 168',
  'M 370 302 H 294 L 272 278 H 232',
];

const PULSE_EDGES = [
  { from: 'idea', to: 'tech', color: '#22D3EE', duration: 2.8, delay: 0 },
  { from: 'tech', to: 'code', color: '#8B5CF6', duration: 2.5, delay: 0.6 },
  { from: 'code', to: 'ai', color: '#22D3EE', duration: 3.1, delay: 1.3 },
  { from: 'tech', to: 'product', color: '#FF6B2B', duration: 2.9, delay: 0.9 },
  { from: 'team', to: 'tech', color: '#22D3EE', duration: 3.3, delay: 1.8 },
];

/**
 * TechNetwork
 * Multi-layered interactive technology & AI architecture visual representing
 * coding, connected systems, and prototype development.
 */
export function TechNetwork({ delay = 0.35 }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.05 });
  const shouldReduceMotion = useReducedMotion();
  const nodes = HERO_DATA.networkNodes;
  const snippets = HERO_DATA.codeSnippets;
  const nodeMap = useMemo(
    () => Object.fromEntries(nodes.map((n) => [n.id, n])),
    [nodes]
  );

  const [activeId, setActiveId] = useState('tech');
  const [userLocked, setUserLocked] = useState(false);
  const [snippetIndex, setSnippetIndex] = useState(0);

  // Differential pointer parallax across 3 visual depth planes
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.5 });

  const backX = useTransform(springX, (v) => v * 0.4);
  const backY = useTransform(springY, (v) => v * 0.4);
  const midX = useTransform(springX, (v) => v * 0.9);
  const midY = useTransform(springY, (v) => v * 0.9);
  const foreX = useTransform(springX, (v) => v * 1.45);
  const foreY = useTransform(springY, (v) => v * 1.45);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * -16);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * -12);
  };

  const handlePointerLeave = () => {
    setUserLocked(false);
    rawX.set(0);
    rawY.set(0);
  };

  // Automated occasional node activation + rotating code fragments (only while visible)
  useEffect(() => {
    if (shouldReduceMotion || userLocked || !isInView) return;
    const ids = nodes.map((n) => n.id);
    const interval = setInterval(() => {
      setActiveId((prev) => {
        const nextIdx = (ids.indexOf(prev) + 1) % ids.length;
        return ids[nextIdx];
      });
      setSnippetIndex((prev) => (prev + 1) % snippets.length);
    }, 3400);
    return () => clearInterval(interval);
  }, [shouldReduceMotion, userLocked, isInView, nodes, snippets.length]);

  const activeNode = nodeMap[activeId] || nodes[0];

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-[540px] select-none"
    >
      {/* Subtle technological frame */}
      <div className="relative overflow-hidden border border-border-strong/75 bg-surface/92 p-4 sm:p-5">
        {/* Subtle animated scan line (only while in viewport) */}
        {!shouldReduceMotion && isInView && (
          <motion.div
            aria-hidden="true"
            animate={{ y: ['0%', '100%'], opacity: [0, 0.28, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
          />
        )}

        {/* Corner wireframe brackets */}
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-cyan"
        />
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-violet"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-border-strong"
        />
        <span
          aria-hidden="true"
          className="absolute right-0 bottom-0 h-2.5 w-2.5 border-b border-r border-accent/70"
        />

        {/* Top micro-header */}
        <div className="relative z-20 flex items-center justify-between border-b border-border/80 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
          <span className="flex items-center gap-2 text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
            AI NETWORK // CONNECTED
          </span>
          <span className="hidden sm:inline-block text-ink-subtle">
            TECHNICAL SYSTEM
          </span>
          <span className="text-accent">2K26 ARCHIVE</span>
        </div>

        {/* Multi-layer Interactive Canvas */}
        <div className="relative mt-2 aspect-[400/370] w-full overflow-hidden">
          {/* LAYER 1 (Back): Wireframe grid & PCB circuit traces */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: backX, y: backY }}
            className="pointer-events-none absolute -inset-2 will-change-transform"
          >
            <div
              className="absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.06) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
            <svg viewBox="0 0 400 380" className="h-full w-full" fill="none">
              {CIRCUIT_TRACES.map((d, idx) => (
                <motion.path
                  key={`trace-${idx}`}
                  d={d}
                  stroke="rgba(139, 92, 246, 0.25)"
                  strokeWidth="0.9"
                  initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 1.1, delay: delay + idx * 0.1, ease: 'easeOut' }
                  }
                />
              ))}
            </svg>
          </motion.div>

          {/* LAYER 2 (Mid): Connected Network Lines, Pulses & Interactive Nodes */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: midX, y: midY }}
            className="absolute inset-0 will-change-transform"
          >
            <svg
              viewBox="0 0 400 380"
              className="absolute inset-0 h-full w-full overflow-visible"
              fill="none"
            >
              {EDGES.map(([fromId, toId], idx) => {
                const a = nodeMap[fromId];
                const b = nodeMap[toId];
                if (!a || !b) return null;
                const isHighlighted = fromId === activeId || toId === activeId;

                return (
                  <motion.line
                    key={`${fromId}-${toId}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{
                      pathLength: 1,
                      stroke: isHighlighted
                        ? 'rgba(34, 211, 238, 0.72)'
                        : 'rgba(255, 255, 255, 0.12)',
                      strokeWidth: isHighlighted ? 1.5 : 0.9,
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            pathLength: {
                              duration: 0.85,
                              delay: delay + idx * 0.05,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            stroke: { duration: 0.25 },
                          }
                    }
                  />
                );
              })}

              {/* Glowing node connection anchors */}
              {nodes.map((node) => (
                <circle
                  key={`anchor-${node.id}`}
                  cx={node.x}
                  cy={node.y}
                  r={node.id === activeId ? 14 : 6}
                  fill={
                    node.id === activeId
                      ? node.isCore
                        ? 'rgba(255,107,43,0.16)'
                        : 'rgba(34,211,238,0.16)'
                      : 'rgba(255,255,255,0.03)'
                  }
                />
              ))}

              {/* Flowing data pulses along selected edges (paused off-screen) */}
              {!shouldReduceMotion &&
                isInView &&
                PULSE_EDGES.map((edge, idx) => {
                  const a = nodeMap[edge.from];
                  const b = nodeMap[edge.to];
                  if (!a || !b) return null;

                  return (
                    <motion.circle
                      key={`pulse-${idx}`}
                      r={2.5}
                      fill={edge.color}
                      initial={{ cx: a.x, cy: a.y, opacity: 0 }}
                      animate={{
                        cx: [a.x, b.x],
                        cy: [a.y, b.y],
                        opacity: [0, 0.95, 0],
                      }}
                      transition={{
                        duration: edge.duration,
                        delay: delay + 0.55 + edge.delay,
                        repeat: Infinity,
                        repeatDelay: 0.75,
                        ease: 'easeInOut',
                      }}
                    />
                  );
                })}
            </svg>

            {/* Interactive Nodes */}
            {nodes.map((node, idx) => {
              const Icon = NODE_ICONS[node.id] || Cpu;
              const isActive = node.id === activeId;
              const leftPct = `${(node.x / 400) * 100}%`;
              const topPct = `${(node.y / 380) * 100}%`;

              return (
                <motion.button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => {
                    setUserLocked(true);
                    setActiveId(node.id);
                  }}
                  onFocus={() => {
                    setUserLocked(true);
                    setActiveId(node.id);
                  }}
                  onClick={() => {
                    setUserLocked(true);
                    setActiveId(node.id);
                  }}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.8 }
                  }
                  animate={
                    shouldReduceMotion || !isInView
                      ? { opacity: 1, scale: 1, y: 0 }
                      : {
                          opacity: 1,
                          scale: 1,
                          y: [0, idx % 2 === 0 ? -3 : 3, 0],
                        }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          opacity: { duration: 0.45, delay: delay + 0.2 + idx * 0.07 },
                          scale: { duration: 0.45, delay: delay + 0.2 + idx * 0.07 },
                          y: {
                            duration: 4.8 + idx * 0.45,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          },
                        }
                  }
                  style={{ left: leftPct, top: topPct }}
                  data-cursor="interactive"
                  aria-label={`${node.label}: ${node.role}`}
                  className={[
                    'group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 transition-all duration-300 active:scale-95 sm:px-3',
                    node.isCore ? 'z-20' : 'z-10',
                    isActive
                      ? node.isCore
                        ? 'border-accent bg-surface-elevated text-ink shadow-[0_0_22px_rgba(255,107,43,0.3)] scale-105'
                        : 'border-cyan bg-surface-elevated text-ink shadow-[0_0_18px_rgba(34,211,238,0.25)] scale-105'
                      : 'border-border-strong bg-bg/92 text-ink-muted hover:border-cyan/70 hover:text-ink',
                  ].join(' ')}
                >
                  <Icon
                    className={[
                      'h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5',
                      isActive
                        ? node.isCore
                          ? 'text-accent'
                          : 'text-cyan'
                        : 'text-ink-subtle group-hover:text-cyan',
                    ].join(' ')}
                  />
                  <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] sm:text-[10px]">
                    {node.label}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* LAYER 3 (Foreground): Floating Architectural Micro-Panels */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: foreX, y: foreY }}
            className="pointer-events-none absolute inset-0 z-20 will-change-transform"
          >
            <div className="hidden sm:flex items-center gap-2 border border-border/80 bg-bg/92 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ink-muted absolute top-3 left-2">
              <span className="h-1 w-1 rounded-full bg-cyan" />
              SYSTEM / 01
            </div>

            <div className="hidden sm:flex items-center gap-2 border border-border/80 bg-bg/92 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ink-muted absolute right-2 bottom-3">
              <span className="h-1 w-1 rounded-full bg-accent" />
              PROTOTYPE // BUILD / 36H
            </div>
          </motion.div>
        </div>

        {/* Live Appearing/Fading Code Telemetry Footer */}
        <div className="relative z-20 mt-2 flex flex-col gap-1 border-t border-border/80 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] text-cyan">
            <span className="shrink-0 text-accent">&gt;</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={userLocked ? activeNode.snippet : snippets[snippetIndex]}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="truncate"
              >
                {userLocked ? activeNode.snippet : snippets[snippetIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-ink-subtle">
            {activeNode.role}
          </span>
        </div>
      </div>
    </div>
  );
}
