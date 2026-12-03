import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * ScrollProgress
 * Hairline top viewport progress bar tracking continuous storytelling scroll.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[70] h-[2px] bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-gradient-to-r from-cyan via-violet to-accent"
      />
    </div>
  );
}
