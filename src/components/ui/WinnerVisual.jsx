import { useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Neutral technical blueprint diagrams (used only while official images/categories are pending).
 * Distinct visual compositions per rank without fabricating a project domain.
 */
function NeutralBlueprint({ rank, reduced }) {
  if (rank === '02') {
    return (
      <svg viewBox="0 0 360 220" className="h-full w-full" fill="none">
        <rect
          x="34"
          y="34"
          width="292"
          height="152"
          stroke="rgba(139,92,246,0.2)"
          strokeDasharray="4 4"
        />
        <motion.path
          d="M 60 110 H 140 L 170 72 H 296 M 140 110 L 170 148 H 296"
          stroke="rgba(34,211,238,0.55)"
          strokeWidth="1.2"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.0, ease: EASE_OUT }}
        />
        {[
          { x: 60, y: 110, label: 'INPUT' },
          { x: 140, y: 110, label: 'CORE' },
          { x: 296, y: 72, label: 'BRANCH_A' },
          { x: 296, y: 148, label: 'BRANCH_B' },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="4.5" fill="#050505" stroke="#22D3EE" strokeWidth="1.3" />
            <text
              x={n.x}
              y={n.y - 11}
              textAnchor="middle"
              fill="#8B8D98"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (rank === '03') {
    return (
      <svg viewBox="0 0 360 220" className="h-full w-full" fill="none">
        <motion.line
          x1="48"
          y1="110"
          x2="312"
          y2="110"
          stroke="rgba(34,211,238,0.5)"
          strokeWidth="1.2"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        />
        {[
          { x: 64, label: 'STAGE_01', w: 56 },
          { x: 152, label: 'STAGE_02', w: 56 },
          { x: 240, label: 'STAGE_03', w: 56 },
        ].map((box, idx) => (
          <motion.g
            key={box.label}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.2 + idx * 0.12 }}
          >
            <rect
              x={box.x}
              y="82"
              width={box.w}
              height="56"
              fill="#08090B"
              stroke={idx === 2 ? '#FF6B2B' : 'rgba(34,211,238,0.45)'}
              strokeWidth="1.1"
            />
            <text
              x={box.x + box.w / 2}
              y="113"
              textAnchor="middle"
              fill="#F4F1EA"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              {box.label}
            </text>
          </motion.g>
        ))}
      </svg>
    );
  }

  // Primary Winner 01 architectural schematic
  return (
    <svg viewBox="0 0 420 250" className="h-full w-full" fill="none">
      <rect
        x="34"
        y="30"
        width="352"
        height="190"
        stroke="rgba(255,255,255,0.08)"
      />
      <motion.path
        d="M 76 125 H 164 V 74 H 264 V 125 H 344 M 164 125 V 176 H 264 V 125"
        stroke="rgba(34,211,238,0.6)"
        strokeWidth="1.3"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
      />
      <circle
        cx="214"
        cy="125"
        r="24"
        fill="rgba(34,211,238,0.08)"
        stroke="#22D3EE"
        strokeWidth="1.3"
      />
      <text
        x="214"
        y="128"
        textAnchor="middle"
        fill="#F4F1EA"
        fontSize="8.5"
        fontFamily="JetBrains Mono, monospace"
      >
        SYSTEM_01
      </text>

      {[
        { x: 76, y: 125, label: 'ENTRY' },
        { x: 264, y: 74, label: 'MODULE_A' },
        { x: 264, y: 176, label: 'MODULE_B' },
        { x: 344, y: 125, label: 'OUTPUT' },
      ].map((pt) => (
        <g key={pt.label}>
          <circle cx={pt.x} cy={pt.y} r="4.5" fill="#050505" stroke="#FF6B2B" strokeWidth="1.3" />
          <text
            x={pt.x}
            y={pt.y - 11}
            textAnchor="middle"
            fill="#8B8D98"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            {pt.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * WinnerVisual
 * Layered spotlight visual frame supporting either a verified official project
 * image (with masked reveal, grayscale-to-color hover, and spring shift) or a
 * category-neutral technical blueprint placeholder.
 */
export function WinnerVisual({ entry, isPrimary = false }) {
  const shouldReduceMotion = useReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 110, damping: 24, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.4 });

  // Subtle 2–5px layered pointer shift
  const bgX = useTransform(springX, (v) => v * 0.4);
  const bgY = useTransform(springY, (v) => v * 0.4);
  const fgX = useTransform(springX, (v) => v * 1);
  const fgY = useTransform(springY, (v) => v * 1);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * -8);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * -6);
    setSpot({ x: xPct, y: yPct, active: true });
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, clipPath: 'inset(8% 0% 8% 0%)' }
      }
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.85, delay: 0.25, ease: EASE_OUT }
      }
      data-cursor="interactive"
      className="group relative overflow-hidden border border-border-strong bg-surface/85 p-4 sm:p-6"
    >
      {/* Subtle cursor-following border highlight */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(34,211,238,0.14), transparent 65%)`,
          }}
        />
      )}

      {/* Corner architectural marks */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-cyan"
      />
      <span
        aria-hidden="true"
        className="absolute right-0 bottom-0 h-2.5 w-2.5 border-b border-r border-accent"
      />

      {/* Top technical readout */}
      <div className="relative z-10 flex items-center justify-between border-b border-border/80 pb-3 font-mono text-[10px] uppercase tracking-[0.2em]">
        <span className="text-cyan">{entry.visualCode}</span>
        <span className="text-ink-subtle">RANK // {entry.rank}</span>
      </div>

      {/* Layered Visual Canvas */}
      <div
        className={[
          'relative mt-4 overflow-hidden bg-bg/85',
          isPrimary ? 'aspect-[16/9]' : 'aspect-[16/10]',
        ].join(' ')}
      >
        {/* Background layer (moves less) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: bgX, y: bgY }}
          className="pointer-events-none absolute -inset-2 opacity-35 will-change-transform"
        >
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.06) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        </motion.div>

        {/* Foreground layer (moves slightly more) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: fgX, y: fgY }}
          className="relative z-10 flex h-full w-full items-center justify-center p-3 will-change-transform"
        >
          {entry.image ? (
            <img
              src={entry.image}
              alt={`${entry.teamName} — ${entry.projectTitle}`}
              loading="lazy"
              className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
            />
          ) : (
            <NeutralBlueprint rank={entry.rank} reduced={shouldReduceMotion} />
          )}
        </motion.div>
      </div>

      {/* Caption footer */}
      <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
        <span>{entry.visualCaption}</span>
        {entry.isPending && (
          <span className="text-accent">ASSET_SLOT // PENDING</span>
        )}
      </div>
    </motion.div>
  );
}
