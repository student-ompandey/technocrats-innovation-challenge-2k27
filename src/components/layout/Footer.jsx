import { Mail, MapPin, Phone } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../../data/siteConfig';

/**
 * Footer
 * Clean editorial 4-column light footer matching the warm ivory visual system.
 */
export function Footer({ onNavigateHomeSection }) {
  const { contact, resources } = SITE_META;

  return (
    <footer
      id="site-footer"
      className="border-t border-border bg-surface text-ink"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1 — ABOUT */}
          <div className="space-y-3 lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={SITE_META.branding.emblem}
                alt={SITE_META.branding.emblemAlt}
                width={SITE_META.branding.emblemWidth}
                height={SITE_META.branding.emblemHeight}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto shrink-0 object-contain"
              />
              <h2 className="font-display text-base font-bold tracking-tight text-ink">
                {SITE_META.organization}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              {SITE_META.shortDescription}
            </p>
            <p className="text-xs font-medium text-ink-subtle">
              Organized by {SITE_META.hostBody}
            </p>
            <div className="pt-2">
              <img
                src={SITE_META.branding.instituteLockup}
                alt={SITE_META.branding.instituteLockupAlt}
                width={SITE_META.branding.instituteLockupWidth}
                height={SITE_META.branding.instituteLockupHeight}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto max-w-[235px] object-contain opacity-95 transition-opacity duration-200 hover:opacity-100"
              />
            </div>
          </div>

          {/* Column 2 — NAVIGATION */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Navigation
            </h3>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    if (onNavigateHomeSection) {
                      e.preventDefault();
                      onNavigateHomeSection(link.id);
                    }
                  }}
                  className="text-sm text-ink-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3 — RESOURCES (no fake routes) */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Resources
            </h3>
            <ul className="space-y-2">
              {resources.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-3 text-sm text-ink-muted"
                >
                  <span>{item.label}</span>
                  <span className="rounded-full bg-surface-soft px-2 py-0.5 text-[11px] font-medium text-ink-subtle">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — CONTACT */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-ink-muted">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-accent"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="break-words">{contact.email}</span>
                </a>
              </li>

              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_META.copyrightText}</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>{SITE_META.archiveLabel}</span>
            <span className="font-medium text-accent">
              {SITE_META.registration.navBadge}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
