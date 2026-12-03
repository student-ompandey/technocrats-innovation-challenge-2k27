import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Image as ImageIcon } from 'lucide-react';

/**
 * ParallaxImage
 * Scroll-driven parallax media frame with clip-path mask reveal, lazy loading,
 * grayscale-to-color hover zoom, and cursor-following light highlight.
 */
export function ParallaxImage({
  src,
  alt,
  code,
  caption,
  aspectClass = 'aspect-[16/10]',
  className = '',
  parallaxStrength = 26,
}) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-parallaxStrength, parallaxStrength]
  );

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y: yPct, active: true });
  };

  return (
    <motion.figure
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, clipPath: 'inset(10% 0% 10% 0%)' }
      }
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
      }
      data-cursor="interactive"
      className={[
        'group relative overflow-hidden border border-border bg-surface transition-colors duration-500 hover:border-border-cyan',
        aspectClass,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { y }}
        className="h-[115%] w-full -mt-[7%] will-change-transform"
      >
        {src ? (
          <img
            src={src}
            alt={alt || caption || 'Technocrats Innovation Challenge 2K26'}
            loading="lazy"
            className="h-full w-full object-cover object-center grayscale brightness-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-105"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-surface-elevated/80 px-6 text-center transition-all duration-500 group-hover:bg-surface-elevated">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-55 transition-opacity duration-500 group-hover:opacity-95"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(34,211,238,0.14) 0%, rgba(139,92,246,0.09) 42%, transparent 72%)',
              }}
            />
            <span
              aria-hidden="true"
              className="absolute top-4 left-4 h-3 w-3 border-t border-l border-white/15 transition-colors group-hover:border-cyan/60"
            />
            <span
              aria-hidden="true"
              className="absolute top-4 right-4 h-3 w-3 border-t border-r border-white/15 transition-colors group-hover:border-cyan/60"
            />

            <div className="relative z-10 flex flex-col items-center gap-2.5">
              <ImageIcon
                className="h-5 w-5 text-cyan/80 transition-transform duration-500 group-hover:scale-110"
                strokeWidth={1.5}
              />
              {code && (
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">
                  {code}
                </span>
              )}
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-muted sm:text-[11px]">
                RESERVED FOR OFFICIAL 2K26 PHOTO
              </span>
            </div>
          </div>
        )}
      </motion.div>

      {/* Cursor-following subtle light */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(260px circle at ${spot.x}% ${spot.y}%, rgba(34,211,238,0.16), transparent 65%)`,
          }}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/20 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"
      />

      {(caption || code) && (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
          <div className="translate-y-1 transition-transform duration-300 group-hover:translate-y-0">
            {code && (
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">
                {code}
              </p>
            )}
            {caption && (
              <p className="mt-1 text-xs text-ink/90 sm:text-sm">{caption}</p>
            )}
          </div>
        </figcaption>
      )}
    </motion.figure>
  );
}
