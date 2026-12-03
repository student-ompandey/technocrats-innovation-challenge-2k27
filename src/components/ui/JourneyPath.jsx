import { motion, useReducedMotion, useTransform } from 'framer-motion';

/**
 * JourneyPath
 * Scroll-linked vertical spine connecting stages 01–05 with a progressively drawn
 * gradient trace and a traveling data packet tracking active progress.
 */
export function JourneyPath({ progress, activeIndex = 0, total = 5 }) {
  const shouldReduceMotion = useReducedMotion();
  const packetTop = useTransform(progress, [0, 1], ['0%', '98%']);

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-6 shrink-0 justify-center select-none"
    >
      {/* Base faint technical track */}
      <div className="absolute top-2 bottom-2 w-px bg-border" />

      {/* Progressively drawn scroll-reactive spine */}
      <motion.div
        style={
          shouldReduceMotion
            ? { scaleY: 1, transformOrigin: '50% 0%' }
            : { scaleY: progress, transformOrigin: '50% 0%' }
        }
        className="absolute top-2 bottom-2 w-[1.5px] bg-gradient-to-b from-cyan via-violet to-accent shadow-[0_0_10px_rgba(34,211,238,0.35)]"
      />

      {/* Scroll-driven active data packet at the leading edge */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ top: packetTop }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <span className="relative flex h-3 w-3 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-bright shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
          </span>
        </motion.div>
      )}

      {/* Stage node markers along the spine */}
      {Array.from({ length: total }).map((_, idx) => {
        const pct = total > 1 ? (idx / (total - 1)) * 92 + 4 : 50;
        const isReached = idx <= activeIndex;
        const isCurrent = idx === activeIndex;

        return (
          <span
            key={idx}
            style={{ top: `${pct}%` }}
            className={[
              'absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-2.5 w-2.5 items-center justify-center rounded-full border transition-all duration-500',
              isCurrent
                ? 'scale-125 border-accent bg-accent/30 shadow-[0_0_12px_rgba(255,107,43,0.75)]'
                : isReached
                ? 'border-cyan bg-bg'
                : 'border-border-strong bg-bg',
            ].join(' ')}
          >
            <span
              className={[
                'h-1 w-1 rounded-full transition-colors duration-300',
                isCurrent ? 'bg-accent' : isReached ? 'bg-cyan' : 'bg-ink-subtle',
              ].join(' ')}
            />
          </span>
        );
      })}
    </div>
  );
}
