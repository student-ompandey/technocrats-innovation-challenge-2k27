import { GALLERY_DATA } from '../../data/archiveData';
import { Gallery, RevealSection, SectionHeading } from '../ui';

/**
 * GallerySection (Section 05 — HACKATHON GALLERY)
 */
export function GallerySection() {
  return (
    <RevealSection
      id="gallery"
      className="relative border-t border-border py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          kicker={GALLERY_DATA.kicker}
          title={GALLERY_DATA.heading}
          subtitle={GALLERY_DATA.subtitle}
        />

        <div className="mt-12">
          <Gallery frames={GALLERY_DATA.frames} />
        </div>
      </div>
    </RevealSection>
  );
}
