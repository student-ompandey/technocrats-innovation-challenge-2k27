import { motion, useReducedMotion } from 'framer-motion';

const NOISE_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E\")";

const AMBIENT_PARTICLES = [
  { id: 'p1', left: '14%', top: '22%', size: 2, duration: 18, delay: 0 },
  { id: 'p2', left: '28%', top: '68%', size: 1.5, duration: 22, delay: 2 },
  { id: 'p3', left: '46%', top: '34%', size: 2, duration: 19, delay: 4 },
  { id: 'p4', left: '64%', top: '74%', size: 1.5, duration: 24, delay: 1 },
  { id: 'p5', left: '78%', top: '28%', size: 2, duration: 20, delay: 3 },
  { id: 'p6', left: '88%', top: '56%', size: 1.5, duration: 25, delay: 5 },
  { id: 'p7', left: '8%', top: '82%', size: 1.5, duration: 21, delay: 2.5 },
  { id: 'p8', left: '54%', top: '14%', size: 2, duration: 23, delay: 1.5 },
];

/**
 * BackgroundSystem
 * Persistent low-opacity atmospheric canvas: slowly drifting architectural grid,
 * noise texture, ambient cyan/violet glows, tiny particles, and light sweep.
 */
export function BackgroundSystem() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg"
    >
      {/* Slowly moving architectural grid (GPU-friendly seamless 72px loop) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -72], y: [0, -72] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 40, repeat: Infinity, ease: 'linear' }
        }
        className="absolute -inset-[72px] bg-arch-grid opacity-55 will-change-transform"
      />

      {/* Slow-moving ambient cyan & violet gradient glows */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 32, -18, 0], y: [0, -24, 18, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 28, repeat: Infinity, ease: 'easeInOut' }
        }
        className="absolute -top-40 -left-24 h-[520px] w-[520px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.085) 0%, transparent 70%)',
        }}
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -28, 22, 0], y: [0, 26, -16, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 32, repeat: Infinity, ease: 'easeInOut' }
        }
        className="absolute top-[38%] -right-32 h-[560px] w-[560px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.075) 0%, transparent 70%)',
        }}
      />

      {/* Selective Technocrats warm orange ember */}
      <div
        className="absolute bottom-[-12%] left-[32%] h-[420px] w-[420px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 107, 43, 0.05) 0%, transparent 72%)',
        }}
      />

      {/* Tiny continuous ambient particles */}
      {!shouldReduceMotion &&
        AMBIENT_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -26, 0],
              opacity: [0.12, 0.45, 0.12],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-cyan-bright/70"
          />
        ))}

      {/* Occasional horizontal light sweep */}
      {!shouldReduceMotion && (
        <motion.div
          animate={{ x: ['-35%', '120%'], opacity: [0, 0.25, 0] }}
          transition={{
            duration: 9,
            repeat: Infinity,
            repeatDelay: 9,
            ease: 'easeInOut',
          }}
          className="absolute top-[42%] left-0 h-px w-[35%] bg-gradient-to-r from-transparent via-cyan/70 to-transparent"
        />
      )}

      {/* Subtle film grain texture */}
      <div
        className="absolute inset-0 opacity-[0.032] mix-blend-overlay"
        style={{ backgroundImage: NOISE_SVG }}
      />
    </div>
  );
}
