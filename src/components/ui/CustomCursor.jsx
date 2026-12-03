import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * CustomCursor
 * Desktop-only (pointer: fine) subtle precision dot + interactive ring indicator.
 * Automatically disabled on touch viewports and when prefers-reduced-motion is enabled.
 */
export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        const isInteractive = Boolean(
          target.closest('a, button, [role="button"], [data-cursor="interactive"]')
        );
        setInteractive(isInteractive);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [shouldReduceMotion, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={[
        'pointer-events-none fixed inset-0 z-[90] transition-opacity duration-200',
        visible ? 'opacity-100' : 'opacity-0',
      ].join(' ')}
    >
      {/* Precision center dot */}
      <motion.div
        style={{ x: rawX, y: rawY, translateX: '-50%', translateY: '-50%' }}
        className={[
          'fixed top-0 left-0 rounded-full transition-colors duration-200',
          interactive ? 'h-1.5 w-1.5 bg-cyan' : 'h-1.5 w-1.5 bg-ink/90',
        ].join(' ')}
      />

      {/* Outer expansion ring on interactive targets */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: interactive ? 40 : 20,
          height: interactive ? 40 : 20,
          borderColor: interactive
            ? 'rgba(34, 211, 238, 0.7)'
            : 'rgba(244, 241, 234, 0.22)',
          backgroundColor: interactive
            ? 'rgba(34, 211, 238, 0.06)'
            : 'rgba(244, 241, 234, 0)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="fixed top-0 left-0 rounded-full border"
      />
    </div>
  );
}
