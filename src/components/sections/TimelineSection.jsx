import { TIMELINE_DATA } from '../../data/archiveData';
import { RevealSection, SectionHeading, Timeline } from '../ui';

/**
 * TimelineSection (Section 08 — EVENT TIMELINE)
 */
export function TimelineSection() {
  return (
    <RevealSection
      id="timeline"
      className="relative border-t border-border py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                kicker={TIMELINE_DATA.kicker}
                title={TIMELINE_DATA.heading}
                subtitle={TIMELINE_DATA.subtitle}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <Timeline stages={TIMELINE_DATA.stages} />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
