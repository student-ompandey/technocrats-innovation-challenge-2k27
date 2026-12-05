import dsplLogo from '../assets/sponsors/dspl-tech-logo.png';
import codingThinkerLogo from '../assets/sponsors/coding-thinker-logo.png';
import vexiteLogo from '../assets/sponsors/vexite-studio-logo.svg';

/**
 * Sponsors & Partners Data
 * Strictly uses verified TIC 2K26 sponsor names, categories, and official logos.
 * Title Sponsor remains explicitly reserved pending official partner confirmation.
 */

export const SPONSORS_ARCHIVE = {
  eyebrow: 'Partners & Support',
  heading: 'Organizations backing the build.',
  subtitle:
    'The sponsors and technical partners supporting Technocrats Innovation Challenge 2K26.',
  titleSponsor: {
    id: 'title-sponsor',
    tierLabel: 'Title Sponsor',
    secondaryLabel: 'Primary Partner',
    editionLabel: 'TIC 2K26',
    name: null,
    logo: null,
    reservedTitle: 'Title Sponsor Slot Reserved',
    reservedSubtitle: 'Official partner identity pending archival confirmation.',
  },
  tiers: [
    {
      id: 'dspl-tech',
      tierLabel: 'Gold Tier',
      name: 'DSPL TECH',
      logo: dsplLogo,
      logoAlt: 'DSPL TECH official logo',
      logoWidth: 407,
      logoHeight: 373,
      logoSurface: 'light',
      logoPaddingClass: 'p-2',
    },
    {
      id: 'coding-thinker',
      tierLabel: 'Silver Tier',
      name: 'Coding Thinker',
      logo: codingThinkerLogo,
      logoAlt: 'Coding Thinker official logo',
      logoWidth: 510,
      logoHeight: 543,
      logoSurface: 'light',
      logoPaddingClass: 'p-1.5',
    },
    {
      id: 'vexite-studio',
      tierLabel: 'Tech Support',
      name: 'Vexite Studio',
      logo: vexiteLogo,
      logoAlt: 'Vexite Studio official logo',
      logoWidth: 128,
      logoHeight: 128,
      logoSurface: 'dark',
      logoPaddingClass: 'p-3',
    },
  ],
};
