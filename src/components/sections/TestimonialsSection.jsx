import { TESTIMONIALS_ARCHIVE } from '../../data/testimonialsData';
import { RevealSection, SectionHeading, TestimonialCard } from '../ui';

/**
 * TestimonialsSection
 * Compact 2x2 editorial grid for verified reflections and reserved participant slots.
 */
export function TestimonialsSection() {
  return (
    <RevealSection
      id="testimonials"
      className="border-t border-border py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={TESTIMONIALS_ARCHIVE.eyebrow}
          title={TESTIMONIALS_ARCHIVE.heading}
          subtitle={TESTIMONIALS_ARCHIVE.subtitle}
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TESTIMONIALS_ARCHIVE.items.map((item, idx) => (
            <TestimonialCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
