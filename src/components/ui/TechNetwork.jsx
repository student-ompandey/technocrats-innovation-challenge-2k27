import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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

const PULSE_EDGES = [
  { from: 'idea', to: 'tech', color: '#22D3EE', duration: 2.8, delay: 0 },
  { from: 'tech', to: 'code', color: '#8B5CF6', duration: 2.6, delay: 0.7 },
  { from: 'code', to: 'ai', color: '#22D3EE', duration: 3.1, delay: 1.4 },
  { from: 'tech', to: 'product', color: '#FF6B2B', duration: 2.9, delay: 0.9 },
  { from: 'team', to: 'tech', color: '#22D3EE', duration: 3.2, delay: 1.9 },
];

/**
 * TechNetwork
 * Interactive live innovation network representing coding, AI, collaboration,
 * and prototype shipping inside the 36-hour hackathon system.
 */
export function TechNetwork({ delay = 0.35 }) {
  const shouldReduceMotion = useReducedMotion();
  const nodes = HERO_DATA.networkNodes;
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  const [activeId, setActiveId] = useState('tech');
  const [userLocked, setUserLocked] = useState(false);

  // Subtle automated connection activation cycle when user isn't hovering a node
  useEffect(() => {
    if (shouldReduceMotion || userLocked) return;
    const ids = nodes.map((n) => n.id);
    const interval = setInterval(() => {
      setActiveId((prev) => {
        const nextIdx = (ids.indexOf(prev) + 1) % ids.length;
        return ids[nextIdx];
      });
    }, 3200);
    return () => clearInterval(interval);
  }, [shouldReduceMotion, userLocked, nodes]);

  const activeNode = nodeMap[activeId] || nodes[0];

  return (
    <div
      onMouseLeave={() => setUserLocked(false)}
      className="relative mx-auto w-full max-w-[520px] select-none"
    >
      {/* Subtle technological backdrop frame */}
      <div className="relative overflow-hidden border border-border-strong/70 bg-surface/65 p-4 backdrop-blur-md sm:p-5">
        {/* Corner system markers */}
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-cyan"
        />
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-violet"
        />

        {/* Top micro-header */}
        <div className="flex items-center justify-between border-b border-border/80 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
          <span className="flex items-center gap-2 text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
            INNOVATION_NETWORK // LIVE
          </span>
          <span className="text-ink-subtle">TIC_2K26</span>
        </div>

        {/* Network Canvas */}
        <div className="relative mt-2 aspect-[400/370] w-full">
          {/* Fine circuit grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.06) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          {/* SVG Connection Lines & Traveling Data Packets */}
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
                      : 'rgba(255, 255, 255, 0.1)',
                    strokeWidth: isHighlighted ? 1.5 : 0.9,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          pathLength: {
                            duration: 0.9,
                            delay: delay + idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          stroke: { duration: 0.3 },
                        }
                  }
                />
              );
            })}

            {/* Data pulses traveling along network edges */}
            {!shouldReduceMotion &&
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
                      delay: delay + 0.5 + edge.delay,
                      repeat: Infinity,
                      repeatDelay: 0.8,
                      ease: 'easeInOut',
                    }}
                  />
                );
              })}
          </svg>

          {/* Interactive Node Badges */}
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
                    : { opacity: 0, scale: 0.75 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.45,
                        delay: delay + 0.25 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                style={{ left: leftPct, top: topPct }}
                data-cursor="interactive"
                aria-label={`${node.label}: ${node.role}`}
                className={[
                  'group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 transition-all duration-300 sm:px-3',
                  node.isCore ? 'z-20' : 'z-10',
                  isActive
                    ? node.isCore
                      ? 'border-accent bg-surface-elevated text-ink shadow-[0_0_24px_rgba(255,107,43,0.32)] scale-105'
                      : 'border-cyan bg-surface-elevated text-ink shadow-[0_0_20px_rgba(34,211,238,0.28)] scale-105'
                    : 'border-border-strong bg-bg/90 text-ink-muted hover:border-cyan/70 hover:text-ink',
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
        </div>

        {/* Live Terminal Telemetry Footer */}
        <div className="mt-2 flex flex-col gap-1 border-t border-border/80 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-mono text-[10px] text-cyan">
            <span className="text-accent">&gt;</span>
            <span className="truncate">{activeNode.snippet}</span>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-subtle">
            {activeNode.role}
          </span>
        </div>
      </div>
    </div>
  );
}
