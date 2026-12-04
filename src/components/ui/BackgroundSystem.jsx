import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const AMBIENT_PARTICLES = [
  { id: 'p1', left: '14%', top: '22%', size: 2, duration: 18, delay: 0 },
  { id: 'p2', left: '34%', top: '68%', size: 1.5, duration: 22, delay: 2 },
  { id: 'p3', left: '54%', top: '34%', size: 2, duration: 19, delay: 4 },
  { id: 'p4', left: '78%', top: '28%', size: 2, duration: 20, delay: 3 },
  { id: 'p5', left: '88%', top: '56%', size: 1.5, duration: 25, delay: 5 },
];

/**
 * BackgroundSystem
 * Persistent low-opacity atmospheric canvas:
 * - Pre-feathered radial ambient glows (zero CSS filter: blur() recomposition)
 * - CSS compositor-only grid drift on desktop fine-pointer devices
 * - Desktop-only lightweight ambient particles & sweep
 */
export function BackgroundSystem() {
  const shouldReduceMotion = useReducedMotion();
  const [isDesktopFine, setIsDesktopFine] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px) and (pointer: fine)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const sync = () => setIsDesktopFine(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg"
    >
      {/* Architectural grid (GPU CSS animation on desktop, static crisp grid on mobile) */}
      <div
        className={[
          'absolute -inset-[72px] bg-arch-grid opacity-55',
          !shouldReduceMotion && isDesktopFine ? 'animate-arch-grid' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      />

      {/* Pre-feathered ambient cyan, violet & orange glows (no costly runtime blur filters) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(620px circle at 12% 10%, rgba(34, 211, 238, 0.085) 0%, rgba(34, 211, 238, 0.03) 34%, transparent 70%)',
            'radial-gradient(680px circle at 92% 52%, rgba(139, 92, 246, 0.075) 0%, rgba(139, 92, 246, 0.025) 36%, transparent 72%)',
            'radial-gradient(560px circle at 45% 96%, rgba(255, 107, 43, 0.05) 0%, rgba(255, 107, 43, 0.015) 38%, transparent 72%)',
          ].join(', '),
        }}
      />

      {/* Desktop-only subtle ambient particles & light sweep */}
      {!shouldReduceMotion && isDesktopFine && (
        <>
          {AMBIENT_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -24, 0],
                opacity: [0.14, 0.44, 0.14],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-cyan-bright/70 will-change-transform"
            />
          ))}

          <motion.div
            animate={{ x: ['-35%', '120%'], opacity: [0, 0.24, 0] }}
            transition={{
              duration: 9,
              repeat: Infinity,
              repeatDelay: 9,
              ease: 'easeInOut',
            }}
            className="absolute top-[42%] left-0 h-px w-[35%] bg-gradient-to-r from-transparent via-cyan/70 to-transparent will-change-transform"
          />
        </>
      )}
    </div>
  );
}
