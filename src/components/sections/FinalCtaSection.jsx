import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { FINAL_CTA_DATA } from '../../data/archiveData';
import { AnimatedText, MagneticButton, RevealSection } from '../ui';

/**
 * FinalCtaSection (Section 10 — THE NEXT CHAPTER STARTS HERE.)
 * Dramatic closing with cursor-following glow (CSS custom properties, zero re-renders),
 * magnetic 2K27 — COMING SOON button, and non-navigating coming-soon notice.
 */
export function FinalCtaSection() {
  const spotlightRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [clickedNotice, setClickedNotice] = useState(false);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const el = spotlightRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    el.style.setProperty('--sx', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
    el.style.setProperty('--sy', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
  };

  return (
    <RevealSection
      id="next-edition"
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden border-t border-border py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle cursor-reactive spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          '--sx': '50%',
          '--sy': '50%',
          background:
            'radial-gradient(520px circle at var(--sx) var(--sy), rgba(34, 211, 238, 0.1), rgba(139, 92, 246, 0.05) 45%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 text-center sm:px-8 lg:px-12">
        <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {FINAL_CTA_DATA.kicker}
        </span>

        <AnimatedText
          as="h2"
          lines={FINAL_CTA_DATA.headingLines.map((line, i) => ({
            text: line,
            className: i === 1 ? 'text-cyan' : 'text-ink',
          }))}
          className="mt-5 font-display text-[clamp(2.15rem,8.8vw,6rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em]"
        />

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {FINAL_CTA_DATA.supportingText}
        </p>

        <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-ink">
          {FINAL_CTA_DATA.eventLabel}
        </p>

        <div className="mt-9 flex flex-col items-center gap-4">
          <MagneticButton
            variant="comingSoon"
            size="lg"
            icon={ArrowUpRight}
            onClick={() => setClickedNotice(true)}
            aria-label="2K27 registration coming soon"
            className="min-h-[52px]"
          >
            {FINAL_CTA_DATA.ctaLabel}
          </MagneticButton>

          <AnimatePresence mode="wait">
            <motion.p
              key={clickedNotice ? 'clicked' : 'idle'}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={[
                'inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]',
                clickedNotice ? 'text-cyan' : 'text-ink-subtle',
              ].join(' ')}
            >
              <Lock className="h-3 w-3 text-accent" />
              {FINAL_CTA_DATA.ctaActiveMessage}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </RevealSection>
  );
}
