import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

// Shared singleton matchMedia subscription so 20+ surfaces don't register duplicate listeners
const hoverSubscribers = new Set();
let hoverMediaQuery = null;
let canHoverCurrent = false;

function getCanHover() {
  if (typeof window === 'undefined') return false;
  if (!hoverMediaQuery) {
    hoverMediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    canHoverCurrent = hoverMediaQuery.matches;
    hoverMediaQuery.addEventListener('change', (e) => {
      canHoverCurrent = e.matches;
      hoverSubscribers.forEach((cb) => cb(canHoverCurrent));
    });
  }
  return canHoverCurrent;
}

/**
 * InteractiveSurface
 * Reusable GPU-accelerated hover surface adding:
 * - Subtle 3D mouse-tracking tilt & lift (desktop hover: hover and pointer: fine only)
 * - Soft cursor-following inner glow, gradient border shimmer & diagonal light sweep (desktop only)
 * - Touch-friendly tap feedback on mobile & full prefers-reduced-motion support
 */
export function InteractiveSurface({
  as = 'div',
  children,
  tilt = 3.2,
  lift = -3,
  glowColor,
  shine = true,
  borderShimmer = true,
  className = '',
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(getCanHover);

  useEffect(() => {
    const sync = (val) => setCanHover(val);
    hoverSubscribers.add(sync);
    setCanHover(getCanHover());
    return () => hoverSubscribers.delete(sync);
  }, []);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 24, mass: 0.45 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 24, mass: 0.45 });

  const enable3D = canHover && !shouldReduceMotion;

  const handlePointerMove = (e) => {
    onPointerMove?.(e);
    if (!enable3D || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

    rawRotateX.set((0.5 - py) * (tilt * 2));
    rawRotateY.set((px - 0.5) * (tilt * 2));
  };

  const handlePointerLeave = (e) => {
    onPointerLeave?.(e);
    if (!enable3D) return;
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const MotionTag = motion[as] || motion.div;
  const mergedStyle = {
    ...(glowColor && enable3D ? { '--surface-glow': glowColor } : undefined),
    ...style,
    ...(enable3D
      ? { transformPerspective: 950, rotateX, rotateY }
      : undefined),
  };

  return (
    <MotionTag
      ref={ref}
      onPointerMove={enable3D || onPointerMove ? handlePointerMove : undefined}
      onPointerLeave={enable3D || onPointerLeave ? handlePointerLeave : undefined}
      whileHover={enable3D && lift !== 0 ? { y: lift } : undefined}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.988 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={mergedStyle}
      className={['interactive-surface relative overflow-hidden', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}

      {enable3D && (
        <>
          <span aria-hidden="true" className="interactive-surface-glow z-20" />
          {borderShimmer && (
            <span aria-hidden="true" className="interactive-surface-border z-20" />
          )}
          {shine && (
            <span aria-hidden="true" className="interactive-surface-shine z-20" />
          )}
        </>
      )}
    </MotionTag>
  );
}
