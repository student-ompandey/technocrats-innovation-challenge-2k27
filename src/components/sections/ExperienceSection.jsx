import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, Lightbulb, Monitor, Terminal, Users } from 'lucide-react';
import { EXPERIENCE_DATA } from '../../data/archiveData';
import { RevealSection, SectionHeading } from '../ui';

const PANEL_ICONS = {
  build: Terminal,
  team: Users,
  idea: Lightbulb,
  present: Monitor,
  innovate: Cpu,
};

const TONE_STYLES = {
  cyan: {
    spot: 'rgba(34, 211, 238, 0.16)',
    border: 'border-border-cyan shadow-[0_0_26px_rgba(34,211,238,0.1)]',
    text: 'text-cyan',
    dot: 'bg-cyan',
    line: 'from-cyan/80',
  },
  violet: {
    spot: 'rgba(139, 92, 246, 0.18)',
    border: 'border-border-violet shadow-[0_0_26px_rgba(139,92,246,0.12)]',
    text: 'text-violet-bright',
    dot: 'bg-violet',
    line: 'from-violet/80',
  },
  accent: {
    spot: 'rgba(255, 107, 43, 0.16)',
    border: 'border-border-accent shadow-[0_0_26px_rgba(255,107,43,0.1)]',
    text: 'text-accent',
    dot: 'bg-accent',
    line: 'from-accent/80',
  },
};

const ENTRY_OFFSETS = [
  { x: -24, y: 12 },
  { x: 0, y: 28 },
  { x: 0, y: -22 },
  { x: 0, y: 28 },
  { x: 24, y: 12 },
];

/**
 * ExperienceSection (Section 02 — 36-HOUR EXPERIENCE)
 * Five interactive panels (BUILD, TEAM, IDEA, PRESENT, INNOVATE) with directional
 * scroll entry, spring expansion, cursor-following glow, animated border trace,
 * and internal parallax.
 */
export function ExperienceSection() {
  const [activeId, setActiveId] = useState(EXPERIENCE_DATA.panels[0].id);
  const [cursorSpots, setCursorSpots] = useState({});
  const shouldReduceMotion = useReducedMotion();

  const handlePanelMove = (id, e) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorSpots((prev) => ({
      ...prev,
      [id]: { x: xPct, y: yPct, bgShiftX: (xPct - 50) * -0.18, bgShiftY: (yPct - 50) * -0.18 },
    }));
  };

  return (
    <RevealSection
      id="experience"
      className="relative border-t border-border py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          kicker={EXPERIENCE_DATA.kicker}
          title={EXPERIENCE_DATA.heading}
          subtitle={EXPERIENCE_DATA.subtitle}
        />

        <div className="mt-10 flex flex-col gap-3 lg:mt-12 lg:h-[440px] lg:flex-row">
          {EXPERIENCE_DATA.panels.map((panel, idx) => {
            const isActive = activeId === panel.id;
            const tone = TONE_STYLES[panel.tone] || TONE_STYLES.cyan;
            const Icon = PANEL_ICONS[panel.id] || Terminal;
            const entry = ENTRY_OFFSETS[idx % ENTRY_OFFSETS.length];
            const spot = cursorSpots[panel.id] || {
              x: 50,
              y: 35,
              bgShiftX: 0,
              bgShiftY: 0,
            };

            return (
              <motion.button
                key={panel.id}
                type="button"
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: entry.x, y: entry.y }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                onPointerMove={(e) => handlePanelMove(panel.id, e)}
                onMouseEnter={() => setActiveId(panel.id)}
                onFocus={() => setActiveId(panel.id)}
                onClick={() => setActiveId(panel.id)}
                aria-expanded={isActive}
                data-cursor="interactive"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 200, damping: 24, delay: idx * 0.04 }
                }
                className={[
                  'group relative flex flex-col justify-between overflow-hidden border bg-surface/85 p-5 text-left transition-colors duration-300 sm:p-7',
                  isActive
                    ? `${tone.border} lg:flex-[2.9]`
                    : 'border-border hover:border-border-strong lg:flex-[1]',
                ].join(' ')}
              >
                {/* Cursor-following glow inside card */}
                <div
                  aria-hidden="true"
                  className={[
                    'pointer-events-none absolute inset-0 transition-opacity duration-300',
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-70',
                  ].join(' ')}
                  style={{
                    background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, ${tone.spot}, transparent 68%)`,
                  }}
                />

                {/* Internal parallax technical grid inside panel */}
                <div
                  aria-hidden="true"
                  style={{
                    transform: shouldReduceMotion
                      ? undefined
                      : `translate3d(${spot.bgShiftX}px, ${spot.bgShiftY}px, 0)`,
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                  className={[
                    'pointer-events-none absolute -inset-4 transition-opacity duration-500',
                    isActive ? 'opacity-40' : 'opacity-10',
                  ].join(' ')}
                />

                {/* Animated border trace */}
                {isActive && !shouldReduceMotion && (
                  <>
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: '0% 50%' }}
                      className={`absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r ${tone.line} to-transparent`}
                    />
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: '100% 50%' }}
                      className={`absolute right-0 bottom-0 left-0 h-px bg-gradient-to-l ${tone.line} to-transparent`}
                    />
                  </>
                )}

                {/* Top Meta + Continuous Subtle Icon Motion */}
                <div className="relative z-10 flex w-full items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <motion.span
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { y: [0, -2.5, 0], opacity: [0.75, 1, 0.75] }
                      }
                      transition={
                        shouldReduceMotion
                          ? undefined
                          : {
                              duration: 3.4,
                              delay: idx * 0.3,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }
                      }
                    >
                      <Icon
                        className={[
                          'h-4 w-4',
                          isActive ? tone.text : 'text-ink-subtle group-hover:text-ink',
                        ].join(' ')}
                      />
                    </motion.span>
                    <span
                      className={[
                        'font-mono text-xs uppercase tracking-[0.2em]',
                        isActive ? tone.text : 'text-ink-subtle',
                      ].join(' ')}
                    >
                      {panel.number} // {panel.title}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={[
                      'h-1.5 w-1.5 rounded-full transition-transform duration-300',
                      isActive ? `${tone.dot} scale-125` : 'bg-white/15',
                    ].join(' ')}
                  />
                </div>

                {/* Bottom Title & Progressive Details */}
                <div className="relative z-10 mt-6 lg:mt-0">
                  <p
                    className={[
                      'font-mono text-[10px] uppercase tracking-[0.18em] transition-opacity duration-300',
                      isActive ? 'opacity-100 text-ink-muted' : 'opacity-0 lg:hidden',
                    ].join(' ')}
                  >
                    {panel.meta}
                  </p>

                  <h3
                    className={[
                      'mt-2 font-display font-bold uppercase leading-[1.02] tracking-tight transition-all duration-300',
                      isActive
                        ? 'text-2xl text-ink sm:text-3xl lg:text-4xl'
                        : 'text-xl text-ink-muted group-hover:text-ink',
                    ].join(' ')}
                  >
                    {isActive ? panel.headline : panel.title}
                  </h3>

                  {isActive && (
                    <motion.p
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.32, ease: 'easeOut' }}
                      className="mt-3 max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm"
                    >
                      {panel.description}
                    </motion.p>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
