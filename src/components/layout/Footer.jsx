import { NAV_LINKS, SITE_META } from '../../data/siteConfig';

/**
 * Footer
 * Minimal architectural archive footer.
 */
export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-bg/90">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-ink">
              {SITE_META.eventTitle}
            </span>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-subtle">
            {SITE_META.archiveLabel}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="group relative font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted transition-all duration-250 ease-out hover:-translate-y-0.5 hover:text-cyan active:scale-95"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-px w-0 bg-cyan transition-all duration-300 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
          {SITE_META.registration.navBadge}
        </div>
      </div>
    </footer>
  );
}
