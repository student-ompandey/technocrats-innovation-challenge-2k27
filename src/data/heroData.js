import heroOrig from '../assets/gallery/archive-01.jpg';
import heroHigh from '../assets/gallery/archive-01.webp';
import heroThumb from '../assets/gallery/thumbs/archive-01.webp';

/**
 * Hero Section Data
 * Strictly uses verified TIC 2K26 event facts and original 1920x1080 event photograph.
 */
export const HERO_DATA = {
  editionBadge: 'Past Edition • TIC 2K26',
  title: 'TECHNOCRATS INNOVATION CHALLENGE',
  subtitle:
    'A look back at the ideas, teams, mentorship, and prototypes from the 36-hour Technocrats Innovation Challenge 2K26.',
  primaryCta: {
    label: 'Explore the Experience',
    href: '#experience',
  },
  secondaryCta: {
    label: 'Explore Full Gallery',
    href: '#/gallery',
  },
  comingSoonTag: '2K27 — Coming Soon',
  facts: [
    { label: 'Duration', value: '36 Hours' },
    { label: 'Dates', value: '03–05 April 2026' },
    { label: 'Edition', value: 'TIC 2K26' },
  ],
  heroImage: {
    src: heroOrig,
    srcSet: `${heroThumb} 720w, ${heroHigh} 1440w, ${heroOrig} 1920w`,
    sizes: '(min-width: 1024px) 1160px, 95vw',
    width: 1920,
    height: 1080,
    alt: 'Participants collaborating across workstations during Technocrats Innovation Challenge 2K26',
    caption: 'TIC 2K26 • 36-Hour Sprint Floor',
    floatingDetail: {
      title: '36-Hour Live Build',
      meta: '03–05 April 2026 • Segment 01 Lab',
    },
  },
};
