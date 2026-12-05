import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Clean warm-ivory vector illustrations for each of the 5 hackathon stages:
 * 01 Idea -> 02 Team -> 03 Build -> 04 Present -> 05 Innovate.
 */
export function JourneyStageIllustration({ stageId }) {
  const reduced = useReducedMotion();

  if (stageId === 'idea') {
    const nodes = [
      { x: 90, y: 74, label: 'Problem' },
      { x: 250, y: 74, label: 'Scope' },
      { x: 90, y: 176, label: 'Spec' },
      { x: 250, y: 176, label: 'System' },
    ];
    return (
      <svg viewBox="0 0 340 250" className="h-full w-full" fill="none" aria-hidden="true">
        <motion.rect
          x="56"
          y="46"
          width="228"
          height="158"
          rx="14"
          stroke="#D4CDBE"
          strokeWidth="1.2"
          strokeDasharray="5 5"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        />
        <motion.path
          d="M90 74 L250 74 L250 176 L90 176 Z M90 74 L250 176"
          stroke="#E85A1B"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: EASE_OUT }}
        />
        <circle cx="170" cy="125" r="22" fill="#FBF9F5" stroke="#E85A1B" strokeWidth="1.6" />
        <circle cx="170" cy="125" r="5" fill="#E85A1B" />
        {nodes.map((n, i) => (
          <motion.g
            key={n.label}
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.15 + i * 0.06, ease: EASE_OUT }}
          >
            <rect
              x={n.x - 32}
              y={n.y - 14}
              width="64"
              height="28"
              rx="14"
              fill="#FFFFFF"
              stroke="#D4CDBE"
              strokeWidth="1.2"
            />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fill="#141518"
              fontSize="10"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {n.label}
            </text>
          </motion.g>
        ))}
      </svg>
    );
  }

  if (stageId === 'team') {
    const squad = [
      { x: 170, y: 54, label: 'Architecture' },
      { x: 78, y: 178, label: 'Engineering' },
      { x: 262, y: 178, label: 'Design & Pitch' },
    ];
    return (
      <svg viewBox="0 0 340 250" className="h-full w-full" fill="none" aria-hidden="true">
        <motion.circle
          cx="170"
          cy="132"
          r="68"
          stroke="#E7E1D5"
          strokeWidth="1.5"
          initial={reduced ? { scale: 1 } : { scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        />
        <motion.path
          d="M170 54 L78 178 L262 178 Z"
          stroke="#E85A1B"
          strokeOpacity="0.55"
          strokeWidth="1.6"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        />
        <circle cx="170" cy="136" r="18" fill="#FFFFFF" stroke="#E85A1B" strokeWidth="1.6" />
        <text x="170" y="140" textAnchor="middle" fill="#E85A1B" fontSize="10" fontWeight="700">
          SYNC
        </text>
        {squad.map((m, i) => (
          <motion.g
            key={m.label}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.12 + i * 0.08, ease: EASE_OUT }}
          >
            <rect
              x={m.x - 48}
              y={m.y - 15}
              width="96"
              height="30"
              rx="15"
              fill="#FFFFFF"
              stroke="#D4CDBE"
              strokeWidth="1.2"
            />
            <text
              x={m.x}
              y={m.y + 4}
              textAnchor="middle"
              fill="#141518"
              fontSize="10"
              fontWeight="600"
            >
              {m.label}
            </text>
          </motion.g>
        ))}
      </svg>
    );
  }

  if (stageId === 'build') {
    const bars = [
      { y: 70, w: 170, label: 'Day 01 — Core Setup' },
      { y: 118, w: 226, label: 'Day 02 — Mentorship & Sprint' },
      { y: 166, w: 256, label: 'Day 03 — Prototype Freeze' },
    ];
    return (
      <svg viewBox="0 0 340 250" className="h-full w-full" fill="none" aria-hidden="true">
        <rect x="34" y="42" width="272" height="168" rx="14" fill="#FBF9F5" stroke="#E7E1D5" />
        {bars.map((bar, i) => (
          <g key={bar.label}>
            <text x="50" y={bar.y - 7} fill="#525560" fontSize="10" fontWeight="500">
              {bar.label}
            </text>
            <rect x="50" y={bar.y} width="240" height="14" rx="7" fill="#EAE4D8" />
            <motion.rect
              x="50"
              y={bar.y}
              height="14"
              rx="7"
              fill={i === 2 ? '#E85A1B' : '#141518'}
              fillOpacity={i === 2 ? 1 : 0.82 - i * 0.1}
              initial={reduced ? { width: bar.w } : { width: 0 }}
              animate={{ width: bar.w }}
              transition={{ duration: 0.65, delay: i * 0.12, ease: EASE_OUT }}
            />
          </g>
        ))}
      </svg>
    );
  }

  if (stageId === 'present') {
    return (
      <svg viewBox="0 0 340 250" className="h-full w-full" fill="none" aria-hidden="true">
        <motion.rect
          x="48"
          y="42"
          width="244"
          height="136"
          rx="14"
          fill="#FFFFFF"
          stroke="#D4CDBE"
          strokeWidth="1.5"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        />
        <rect x="68" y="64" width="124" height="12" rx="6" fill="#141518" fillOpacity="0.88" />
        <rect x="68" y="86" width="184" height="8" rx="4" fill="#E7E1D5" />
        <rect x="68" y="102" width="150" height="8" rx="4" fill="#E7E1D5" />
        <motion.rect
          x="68"
          y="128"
          width="94"
          height="28"
          rx="14"
          fill="#E85A1B"
          initial={reduced ? { scale: 1 } : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2, ease: EASE_OUT }}
        />
        <text x="115" y="146" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
          LIVE DEMO
        </text>
        <line x1="120" y1="202" x2="220" y2="202" stroke="#D4CDBE" strokeWidth="2" strokeLinecap="round" />
        <line x1="170" y1="178" x2="170" y2="202" stroke="#D4CDBE" strokeWidth="2" />
      </svg>
    );
  }

  // Stage 05: Innovate
  return (
    <svg viewBox="0 0 340 250" className="h-full w-full" fill="none" aria-hidden="true">
      <motion.circle
        cx="170"
        cy="125"
        r="74"
        stroke="#E7E1D5"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        initial={reduced ? { scale: 1 } : { scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      />
      <motion.circle
        cx="170"
        cy="125"
        r="46"
        stroke="#E85A1B"
        strokeOpacity="0.5"
        strokeWidth="1.6"
        initial={reduced ? { scale: 1 } : { scale: 0.82, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
      />
      <circle cx="170" cy="125" r="24" fill="#FFFFFF" stroke="#141518" strokeWidth="1.5" />
      <circle cx="170" cy="125" r="7" fill="#E85A1B" />
      <text x="170" y="220" textAnchor="middle" fill="#525560" fontSize="10" fontWeight="600">
        PROTOTYPES BUILT • LASTING MOMENTUM
      </text>
    </svg>
  );
}
