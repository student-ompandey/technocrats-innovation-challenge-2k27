import { SPONSORS_ARCHIVE } from '../../data/sponsorsData';
import {
  RevealSection,
  SectionHeading,
  SponsorCard,
  SponsorSpotlight,
} from '../ui';

/**
 * SponsorsSection
 * Clean editorial sponsor showcase preserving verified hierarchy:
 * Title Sponsor (reserved placeholder) + Gold Tier (DSPL TECH),
 * Silver Tier (Coding Thinker), and Tech Support (Vexite Studio).
 */
export function SponsorsSection() {
  return (
    <RevealSection
      id="sponsors"
      className="border-t border-border bg-surface-soft/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={SPONSORS_ARCHIVE.eyebrow}
          title={SPONSORS_ARCHIVE.heading}
          subtitle={SPONSORS_ARCHIVE.subtitle}
        />

        <div className="mt-10 space-y-6">
          <SponsorSpotlight sponsor={SPONSORS_ARCHIVE.titleSponsor} />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {SPONSORS_ARCHIVE.tiers.map((sponsor, idx) => (
              <SponsorCard key={sponsor.id} sponsor={sponsor} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
