import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Code2, Cpu, GitBranch, Terminal } from 'lucide-react';
import { TECH_ARCHITECTURE_DATA } from '../../data/archiveData';

const NODE_ICONS = {
  'build-tech': Terminal,
  collab: GitBranch,
  innovate: Cpu,
};

/**
 * TechArchitectureVisual
 * Technology-focused abstract system diagram communicating:
 * BUILDING TECHNOLOGY -> COLLABORATION -> INNOVATION
 * using circuit traces, flowing data pulses, and live code fragments.
 */
export function TechArchitectureVisual() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.05 });
  const shouldReduceMotion = useReducedMotion();
  const nodes = TECH_ARCHITECTURE_DATA.nodes;

  return (
    <div ref={ref} className="relative overflow-hidden border border-border-strong/80 bg-surface/92 p-5 sm:p-7">
      {/* Subtle circuit trace grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top system bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3.5 font-mono text-[10px] uppercase tracking-[0.2em]">
        <span className="flex items-center gap-2 text-cyan">
          <Code2 className="h-3.5 w-3.5" />
          {TECH_ARCHITECTURE_DATA.kicker}
        </span>
        <span className="text-ink-subtle">BUILD // SYNC // SHIP</span>
      </div>

      {/* Architecture Flow Nodes & Circuit Connector */}
      <div className="relative z-10 mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
        {/* Desktop SVG circuit trace connecting the 3 system blocks */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 40"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-9 right-16 left-16 hidden h-10 w-[calc(100%-8rem)] lg:block"
          fill="none"
        >
          <motion.line
            x1="0"
            y1="20"
            x2="900"
            y2="20"
            stroke="rgba(34,211,238,0.28)"
            strokeWidth="1.2"
            strokeDasharray="6 6"
            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          {!shouldReduceMotion && isInView && (
            <motion.circle
              r="3.5"
              fill="#22D3EE"
              animate={{ cx: [0, 900], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              cy="20"
            />
          )}
        </svg>

        {nodes.map((node, idx) => {
          const Icon = NODE_ICONS[node.id] || Terminal;
          return (
            <motion.div
              key={node.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.55, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }
              }
              className="group relative flex flex-col justify-between border border-border bg-bg/90 p-5 transition-colors duration-300 hover:border-border-cyan"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {node.code}
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border-cyan bg-cyan-dim">
                  <Icon className="h-3.5 w-3.5 text-cyan" />
                </div>
              </div>

              <div className="mt-4">
                <h3 className="font-display text-lg font-bold uppercase tracking-tight text-ink sm:text-xl">
                  {node.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {node.detail}
                </p>
              </div>

              <div className="mt-4 border-t border-border/70 pt-3 font-mono text-[10px] text-cyan/90">
                <span className="text-ink-subtle">&gt; </span>
                {node.snippet}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
