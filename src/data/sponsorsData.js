/**
 * Sponsors & Alliances Data (Section 06 — THE ALLIANCES)
 * Contains strictly verified TIC 2K26 sponsor names and categories.
 * Title Sponsor remains explicitly reserved until official partner details are confirmed.
 */

export const SPONSORS_ARCHIVE = {
  index: '06',
  kicker: 'THE ALLIANCES',
  headingLines: ['POWERING THE', 'INNOVATION.'],
  subtitle:
    'The partners and supporters behind Technocrats Innovation Challenge 2K26.',
  closingMark: 'ALLIANCES // TIC 2K26',
  titleSponsor: {
    id: 'title-sponsor',
    category: 'TITLE_SPONSOR',
    tierLabel: 'TITLE SPONSOR',
    secondaryLabel: 'PRIMARY ALLIANCE',
    editionLabel: 'TIC // 2K26',
    name: null,
    logo: null,
    reservedStatus: 'TITLE_SPONSOR // SLOT RESERVED',
  },
  tiers: [
    {
      id: 'dspl-tech',
      index: '01',
      tierLabel: 'GOLD TIER',
      name: 'DSPL TECH',
      logo: null,
      accent: 'accent',
      prominence: 'gold',
    },
    {
      id: 'coding-thinker',
      index: '02',
      tierLabel: 'SILVER TIER',
      name: 'Coding Thinker',
      logo: null,
      accent: 'cyan',
      prominence: 'silver',
    },
    {
      id: 'vexite-studio',
      index: '03',
      tierLabel: 'TECH SUPPORT',
      name: 'Vexite Studio',
      logo: null,
      accent: 'violet',
      prominence: 'support',
    },
  ],
};
