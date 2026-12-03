import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote, User } from 'lucide-react';
import { InteractiveSurface } from './InteractiveSurface';

/**
 * TestimonialTrack
 * Horizontal snap-scrolling testimonial experience with animated quote marks,
 * subtle inactive card rotation, and active focus scaling.
 */
export function TestimonialTrack({ quotes = [] }) {
  const trackRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const stepTo = (nextIdx) => {
    const clamped = Math.max(0, Math.min(quotes.length - 1, nextIdx));
    setActiveIndex(clamped);
    const el = trackRef.current;
    if (!el) return;
    const child = el.children[clamped];
    if (child) {
      child.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'start',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          <span className="text-cyan">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span>/</span>
          <span>{String(quotes.length).padStart(2, '0')}</span>
          <span className="hidden sm:inline-block text-ink-subtle">
            — HORIZONTAL ARCHIVE TRACK
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink-muted transition-all duration-250 hover:-translate-y-0.5 hover:border-cyan hover:text-cyan active:scale-95 disabled:opacity-35 disabled:hover:translate-y-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => stepTo(activeIndex + 1)}
            disabled={activeIndex === quotes.length - 1}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink-muted transition-all duration-250 hover:-translate-y-0.5 hover:border-cyan hover:text-cyan active:scale-95 disabled:opacity-35 disabled:hover:translate-y-0"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 py-3 sm:gap-6"
      >
        {quotes.map((item, idx) => {
          const isActive = idx === activeIndex;
          const inactiveTilt = idx % 2 === 0 ? -1 : 1;

          return (
            <InteractiveSurface
              as="blockquote"
              key={item.id}
              tilt={2.4}
              lift={-3}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: isActive ? 1 : 0.96,
                      rotate: isActive ? 0 : inactiveTilt,
                      opacity: isActive ? 1 : 0.62,
                    }
              }
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              onClick={() => stepTo(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              data-cursor="interactive"
              className={[
                'group flex min-w-[85vw] cursor-pointer snap-start flex-col justify-between border p-6 sm:min-w-[500px] sm:p-9 lg:min-w-[580px]',
                isActive
                  ? 'border-border-cyan bg-surface-elevated/95 shadow-[0_0_32px_rgba(34,211,238,0.09)]'
                  : 'border-border bg-surface/65 md:hover:border-border-strong',
              ].join(' ')}
            >
              <div className="flex items-center justify-between">
                <motion.div
                  animate={
                    shouldReduceMotion || !isActive
                      ? undefined
                      : { scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }
                  }
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Quote
                    className={[
                      'h-6 w-6 transition-colors',
                      isActive ? 'text-cyan' : 'text-ink-subtle',
                    ].join(' ')}
                    strokeWidth={1.5}
                  />
                </motion.div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
                  VOICE // {item.index}
                </span>
              </div>

              <p className="my-7 font-display text-lg font-medium leading-snug tracking-tight text-ink sm:text-2xl">
                “{item.quote}”
              </p>

              <footer className="flex items-center justify-between gap-4 border-t border-border pt-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-strong bg-bg">
                    {item.avatar ? (
                      <img
                        src={item.avatar}
                        alt={item.author}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <User className="h-4 w-4 text-ink-subtle" />
                    )}
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                      {item.author}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                      {item.role}
                    </p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={[
                    'h-1.5 w-1.5 rounded-full transition-transform duration-300',
                    isActive ? 'bg-cyan scale-125' : 'bg-white/20',
                  ].join(' ')}
                />
              </footer>
            </InteractiveSurface>
          );
        })}
      </div>
    </div>
  );
}
