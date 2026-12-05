import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, GitBranch, Music, Terminal } from 'lucide-react';
import { EXPERIENCE_DATA } from '../../data/archiveData';
import { RevealSection, SectionHeading } from '../ui';

const PILLAR_ICONS = {
  'team-build': GitBranch,
  'rapid-eng': Terminal,
  mentorship: Cpu,
  relaxation: Music,
};

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * ExperienceSection
 * Interactive 2x2 editorial pillar cards with smooth staggered entrance,
 * responsive lift, and tactile icon highlights.
 */
export function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <RevealSection
      id="experience"
      className="border-t border-border bg-surface-soft/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={EXPERIENCE_DATA.eyebrow}
              title={EXPERIENCE_DATA.heading}
              subtitle={EXPERIENCE_DATA.narrative}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {EXPERIENCE_DATA.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id] || Terminal;
              return (
                <motion.article
                  key={pillar.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.44, delay: idx * 0.06, ease: EASE_OUT }
                  }
                  className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-[0_14px_32px_-18px_rgba(18,19,22,0.16)]"
                >
                  {/* Animated moving orange top accent line */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 left-0 h-0.5 origin-left scale-x-[0.22] bg-accent/70 transition-transform duration-300 ease-out group-hover:scale-x-100 group-hover:bg-accent"
                  />

                  <div className="flex items-center justify-between">
                    <motion.span
                      whileHover={shouldReduceMotion ? undefined : { rotate: -6, scale: 1.08 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-white"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </motion.span>
                    <span className="rounded-full bg-surface-soft px-2.5 py-0.5 text-xs font-medium text-ink-muted transition-colors duration-200 group-hover:bg-accent-soft group-hover:text-accent">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.detail}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
