import { SPONSORS_DATA } from '../../data/archiveData';
import { RevealSection, SectionHeading, SponsorGrid } from '../ui';

/**
 * SponsorsSection (Section 06 — PARTNERS & SUPPORT)
 */
export function SponsorsSection() {
  return (
    <RevealSection
      id="sponsors"
      className="relative border-t border-border py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          kicker={SPONSORS_DATA.kicker}
          title={SPONSORS_DATA.heading}
          subtitle={SPONSORS_DATA.subtitle}
        />

        <div className="mt-10">
          <SponsorGrid
            partners={SPONSORS_DATA.partners}
            marqueeForward={SPONSORS_DATA.marqueeForward}
            marqueeReverse={SPONSORS_DATA.marqueeReverse}
          />
        </div>
      </div>
    </RevealSection>
  );
}
