import { Mail, MapPin, Phone } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../../data/siteConfig';

/**
 * Footer
 * Compact 4-column architectural archive footer:
 * About -> Navigation -> Resources (verified non-route status) -> Contact.
 */
export function Footer() {
  const { contact, resources } = SITE_META;

  return (
    <footer
      id="site-footer"
      className="relative z-10 overflow-x-clip border-t border-border bg-bg/95"
    >
      <div className="mx-auto max-w-[90rem] px-4 py-12 sm:px-8 sm:py-14 lg:px-12">
        {/* 4-Column Main Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1 — ABOUT */}
          <div className="space-y-3.5 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan">
              ABOUT
            </p>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-accent"
              />
              <h2 className="font-display text-base font-semibold uppercase tracking-[0.12em] text-ink">
                {SITE_META.organization}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              {SITE_META.shortDescription}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/85">
              {SITE_META.hostBody}
            </p>
          </div>

          {/* Column 2 — NAVIGATION */}
          <div className="space-y-3.5 lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan">
              NAVIGATION
            </p>
            <nav
              aria-label="Footer Navigation"
              className="flex flex-col items-start gap-2.5"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="group relative inline-flex items-center font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted transition-colors duration-250 hover:text-cyan"
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 h-px w-0 bg-cyan transition-all duration-300 group-hover:w-full"
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3 — RESOURCES (no fake routes; upcoming documentation notice) */}
          <div className="space-y-3.5 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan">
              RESOURCES
            </p>
            <ul className="space-y-2.5">
              {resources.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-3 border-b border-border/50 pb-2 text-xs text-ink-muted last:border-b-0 last:pb-0"
                >
                  <span>{item.label}</span>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-subtle">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — CONTACT */}
          <div className="space-y-3.5 lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan">
              CONTACT
            </p>
            <ul className="space-y-3 text-sm text-ink-muted">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group inline-flex max-w-full items-start gap-2.5 transition-colors duration-250 hover:text-cyan"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan/80 transition-colors group-hover:text-cyan"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] leading-relaxed break-words sm:text-xs">
                    {contact.email}
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={contact.phoneHref}
                  className="group inline-flex items-center gap-2.5 transition-colors duration-250 hover:text-cyan"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-accent/85 transition-colors group-hover:text-accent"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs tracking-[0.06em]">
                    {contact.phoneDisplay}
                  </span>
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="text-xs leading-relaxed text-ink-muted">
                  {contact.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Archive Bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-border/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
            {SITE_META.copyrightText}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-ink-muted">{SITE_META.archiveLabel}</span>
            <span className="text-cyan">{SITE_META.registration.navBadge}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
