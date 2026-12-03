import { TESTIMONIALS_DATA } from '../../data/archiveData';
import { RevealSection, SectionHeading, TestimonialTrack } from '../ui';

/**
 * TestimonialsSection (Section 07 — WHAT THEY EXPERIENCED)
 */
export function TestimonialsSection() {
  return (
    <RevealSection
      id="testimonials"
      className="relative border-t border-border py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          kicker={TESTIMONIALS_DATA.kicker}
          title={TESTIMONIALS_DATA.heading}
          subtitle={TESTIMONIALS_DATA.subtitle}
        />

        <div className="mt-10">
          <TestimonialTrack quotes={TESTIMONIALS_DATA.quotes} />
        </div>
      </div>
    </RevealSection>
  );
}
