import { motion } from 'framer-motion';

/**
 * WinnerIndex
 * Compact interactive winner navigation index (01, 02, 03...).
 * Highlights active winner on scroll and smoothly scrolls on click.
 */
export function WinnerIndex({ entries = [], activeIndex = 0, onSelect }) {
  const scrollToEntry = (id, idx) => {
    onSelect?.(idx);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <nav aria-label="Winner Index" className="w-full">
      {/* Mobile / Tablet compact horizontal rail */}
      <div className="flex items-center justify-between gap-2 border-y border-border bg-surface/75 px-3 py-2.5 lg:hidden">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
          INDEX
        </span>
        <div className="flex items-center gap-2">
          {entries.map((entry, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => scrollToEntry(entry.id, idx)}
                className={[
                  'relative px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] transition-colors',
                  isActive
                    ? 'text-cyan'
                    : 'text-ink-subtle hover:text-ink-muted',
                ].join(' ')}
              >
                {entry.rank}
                {isActive && (
                  <motion.span
                    layoutId="winner-index-mobile"
                    className="absolute right-1 bottom-0 left-1 h-px bg-cyan"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop sticky vertical index rail */}
      <div className="hidden lg:flex lg:flex-col lg:gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-subtle">
          WINNERS_INDEX
        </span>

        <div className="relative flex flex-col gap-3 border-l border-border pl-4">
          {entries.map((entry, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => scrollToEntry(entry.id, idx)}
                data-cursor="interactive"
                className="group relative flex items-center gap-3 py-1 text-left focus-visible:outline-none"
              >
                {isActive && (
                  <motion.span
                    layoutId="winner-index-desktop"
                    transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                    className="absolute top-1 bottom-1 -left-[17px] w-[2px] bg-cyan"
                  />
                )}
                <span
                  className={[
                    'font-display text-lg font-bold transition-colors duration-300',
                    isActive
                      ? 'text-cyan'
                      : 'text-ink-subtle group-hover:text-ink-muted',
                  ].join(' ')}
                >
                  {entry.rank}
                </span>
                <span
                  className={[
                    'font-mono text-[10px] uppercase tracking-[0.16em] transition-opacity duration-300',
                    isActive
                      ? 'opacity-100 text-ink'
                      : 'opacity-45 text-ink-subtle group-hover:opacity-80',
                  ].join(' ')}
                >
                  {entry.roleLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
