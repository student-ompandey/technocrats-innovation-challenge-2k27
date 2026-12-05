import technocratsEmblem from '../assets/branding/technocrats-emblem.png';
import technocratsTitsLogo from '../assets/branding/technocrats-tits-logo.png';

/**
 * Global Site Configuration & Navigation
 * Clean editorial routes and verified institutional metadata.
 */

export const SITE_META = {
  brandName: 'Technocrats',
  eventTitle: 'Technocrats Innovation Challenge 2K27',
  pastEditionTitle: 'Technocrats Innovation Challenge 2K26',
  archiveLabel: 'TIC 2K26 Archive',
  organization: 'Technocrats Innovation Challenge',
  hostBody: 'Rotaract Club of TIT & Science',
  branding: {
    emblem: technocratsEmblem,
    emblemWidth: 300,
    emblemHeight: 359,
    emblemAlt: 'Technocrats Institute of Technology & Science, Bhopal emblem',
    instituteLockup: technocratsTitsLogo,
    instituteLockupWidth: 2192,
    instituteLockupHeight: 476,
    instituteLockupAlt: 'Technocrats Institute of Technology & Science, Bhopal logo',
  },
  shortDescription:
    'A 36-hour national-level hackathon hosted at Technocrats Institute of Technology & Science, Bhopal.',
  copyrightText: '© 2026 Technocrats Innovation Challenge',
  contact: {
    email: 'technocratsinnovationchallenge@gmail.com',
    phoneDisplay: '+91 82529 71466',
    phoneHref: 'tel:+918252971466',
    location: 'TIT & S Campus, Bhopal, India',
  },
  resources: [
    { label: 'Rules & Guidelines', status: 'Upcoming 2K27' },
    { label: 'Code of Conduct', status: 'Upcoming 2K27' },
    { label: 'Judging Criteria', status: 'Upcoming 2K27' },
    { label: 'Privacy Policy', status: 'Upcoming 2K27' },
  ],
  registration: {
    navBadge: '2K27 — Coming Soon',
    ctaLabel: 'Coming Soon',
    statusNote: '2K27 registration portal is not open yet.',
  },
};

export const NAV_LINKS = [
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'stats', label: 'Impact', href: '#stats' },
  { id: 'sponsors', label: 'Sponsors', href: '#sponsors' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
];
