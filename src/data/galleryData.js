import orig01 from '../assets/gallery/archive-01.jpg';
import orig02 from '../assets/gallery/archive-02.jpg';
import orig03 from '../assets/gallery/archive-03.jpg';
import orig04 from '../assets/gallery/archive-04.jpg';
import orig05 from '../assets/gallery/archive-05.jpg';
import orig06 from '../assets/gallery/archive-06.jpg';
import orig07 from '../assets/gallery/archive-07.jpg';
import orig08 from '../assets/gallery/archive-08.jpg';
import orig09 from '../assets/gallery/archive-09.jpg';
import orig10 from '../assets/gallery/archive-10.jpg';
import orig11 from '../assets/gallery/archive-11.jpg';
import orig12 from '../assets/gallery/archive-12.jpg';
import orig13 from '../assets/gallery/archive-13.jpg';
import orig14 from '../assets/gallery/archive-14.jpg';

import high01 from '../assets/gallery/archive-01.webp';
import high02 from '../assets/gallery/archive-02.webp';
import high03 from '../assets/gallery/archive-03.webp';
import high04 from '../assets/gallery/archive-04.webp';
import high05 from '../assets/gallery/archive-05.webp';
import high06 from '../assets/gallery/archive-06.webp';
import high07 from '../assets/gallery/archive-07.webp';
import high08 from '../assets/gallery/archive-08.webp';
import high09 from '../assets/gallery/archive-09.webp';
import high10 from '../assets/gallery/archive-10.webp';
import high11 from '../assets/gallery/archive-11.webp';
import high12 from '../assets/gallery/archive-12.webp';
import high13 from '../assets/gallery/archive-13.webp';
import high14 from '../assets/gallery/archive-14.webp';

import thumb01 from '../assets/gallery/thumbs/archive-01.webp';
import thumb02 from '../assets/gallery/thumbs/archive-02.webp';
import thumb03 from '../assets/gallery/thumbs/archive-03.webp';
import thumb04 from '../assets/gallery/thumbs/archive-04.webp';
import thumb05 from '../assets/gallery/thumbs/archive-05.webp';
import thumb06 from '../assets/gallery/thumbs/archive-06.webp';
import thumb07 from '../assets/gallery/thumbs/archive-07.webp';
import thumb08 from '../assets/gallery/thumbs/archive-08.webp';
import thumb09 from '../assets/gallery/thumbs/archive-09.webp';
import thumb10 from '../assets/gallery/thumbs/archive-10.webp';
import thumb11 from '../assets/gallery/thumbs/archive-11.webp';
import thumb12 from '../assets/gallery/thumbs/archive-12.webp';
import thumb13 from '../assets/gallery/thumbs/archive-13.webp';
import thumb14 from '../assets/gallery/thumbs/archive-14.webp';

/**
 * Official TIC 2K26 Event Photography Archive (14 verified photographs)
 * - Responsive srcSet pairs crisp 720w WebP, high-quality 1440w WebP, and camera-native originals.
 * - Large homepage displays and Lightbox render high-resolution / original files with zero blurring.
 */
export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Photos' },
  { id: 'hacking', label: 'Hacking Floor' },
  { id: 'stage', label: 'Stage & Moments' },
];

export const GALLERY_ARCHIVE = {
  eyebrow: 'Event Photography',
  heading: 'Moments from the 36-hour build.',
  subtitle:
    'A visual record of the builders, workstations, mentorship sessions, and stage moments from Technocrats Innovation Challenge 2K26.',
  items: [
    {
      id: 'archive-01',
      index: '01',
      category: 'hacking',
      categoryLabel: 'Hacking Floor',
      featuredOnHome: true,
      homeSpan: 'lg:col-span-7',
      homeSizes: '(min-width: 1280px) 720px, (min-width: 640px) 50vw, 95vw',
      aspectClass: 'aspect-[16/10]',
      thumbSrc: thumb01,
      highSrc: high01,
      originalSrc: orig01,
      origWidth: 1920,
      origHeight: 1080,
      width: 1440,
      height: 810,
      thumbWidth: 720,
      thumbHeight: 405,
      objectPosition: 'object-[center_35%]',
      alt: 'Participants working across the main computer lab floor during TIC 2K26',
    },
    {
      id: 'archive-02',
      index: '02',
      category: 'hacking',
      categoryLabel: 'Hacking Floor',
      featuredOnHome: true,
      homeSpan: 'lg:col-span-5',
      homeSizes: '(min-width: 1280px) 510px, (min-width: 640px) 50vw, 95vw',
      aspectClass: 'aspect-[16/10] lg:aspect-[4/3]',
      thumbSrc: thumb02,
      highSrc: high02,
      originalSrc: orig02,
      origWidth: 1920,
      origHeight: 1080,
      width: 1440,
      height: 810,
      thumbWidth: 720,
      thumbHeight: 405,
      objectPosition: 'object-[center_25%]',
      alt: 'Student developers collaborating at laptops during the 36-hour sprint',
    },
    {
      id: 'archive-03',
      index: '03',
      category: 'hacking',
      categoryLabel: 'Hacking Floor',
      featuredOnHome: false,
      thumbSrc: thumb03,
      highSrc: high03,
      originalSrc: orig03,
      origWidth: 1600,
      origHeight: 738,
      width: 1440,
      height: 664,
      thumbWidth: 720,
      thumbHeight: 332,
      objectPosition: 'object-[center_25%]',
      alt: 'Hardware prototype setup and wiring inspection at a team desk',
    },
    {
      id: 'archive-04',
      index: '04',
      category: 'hacking',
      categoryLabel: 'Hacking Floor',
      featuredOnHome: true,
      homeSpan: 'lg:col-span-4',
      homeSizes: '(min-width: 1280px) 410px, (min-width: 640px) 50vw, 95vw',
      aspectClass: 'aspect-[4/3]',
      thumbSrc: thumb04,
      highSrc: high04,
      originalSrc: orig04,
      origWidth: 1920,
      origHeight: 1080,
      width: 1440,
      height: 810,
      thumbWidth: 720,
      thumbHeight: 405,
      objectPosition: 'object-[center_40%]',
      alt: 'Teams building across rows of workstations in the main hackathon hall',
    },
    {
      id: 'archive-05',
      index: '05',
      category: 'hacking',
      categoryLabel: 'Hacking Floor',
      featuredOnHome: true,
      homeSpan: 'lg:col-span-4',
      homeSizes: '(min-width: 1280px) 410px, (min-width: 640px) 50vw, 95vw',
      aspectClass: 'aspect-[4/3]',
      thumbSrc: thumb05,
      highSrc: high05,
      originalSrc: orig05,
      origWidth: 1920,
      origHeight: 1080,
      width: 1440,
      height: 810,
      thumbWidth: 720,
      thumbHeight: 405,
      objectPosition: 'object-[center_30%]',
      alt: 'Participants collaborating across workstation segments during TIC 2K26',
    },
    {
      id: 'archive-06',
      index: '06',
      category: 'hacking',
      categoryLabel: 'Hacking Floor',
      featuredOnHome: false,
      thumbSrc: thumb06,
      highSrc: high06,
      originalSrc: orig06,
      origWidth: 1920,
      origHeight: 1080,
      width: 1440,
      height: 810,
      thumbWidth: 720,
      thumbHeight: 405,
      objectPosition: 'object-[center_30%]',
      alt: 'Engineering teams testing and refining prototypes in the lab',
    },
    {
      id: 'archive-07',
      index: '07',
      category: 'stage',
      categoryLabel: 'Stage & Moments',
      featuredOnHome: false,
      thumbSrc: thumb07,
      highSrc: high07,
      originalSrc: orig07,
      origWidth: 1920,
      origHeight: 1080,
      width: 1440,
      height: 810,
      thumbWidth: 720,
      thumbHeight: 405,
      objectPosition: 'object-[center_20%]',
      alt: 'Participants recognized on stage at Technocrats Institute of Technology & Science',
    },
    {
      id: 'archive-08',
      index: '08',
      category: 'stage',
      categoryLabel: 'Stage & Moments',
      featuredOnHome: true,
      homeSpan: 'lg:col-span-4',
      homeSizes: '(min-width: 1280px) 410px, (min-width: 640px) 50vw, 95vw',
      aspectClass: 'aspect-[4/3]',
      thumbSrc: thumb08,
      highSrc: high08,
      originalSrc: orig08,
      origWidth: 2000,
      origHeight: 1331,
      width: 1440,
      height: 958,
      thumbWidth: 720,
      thumbHeight: 479,
      objectPosition: 'object-[center_20%]',
      alt: 'Student team holding participation certificates on the TIC 2K26 stage',
    },
    {
      id: 'archive-09',
      index: '09',
      category: 'stage',
      categoryLabel: 'Stage & Moments',
      featuredOnHome: false,
      thumbSrc: thumb09,
      highSrc: high09,
      originalSrc: orig09,
      origWidth: 1280,
      origHeight: 960,
      width: 1280,
      height: 960,
      thumbWidth: 720,
      thumbHeight: 540,
      objectPosition: 'object-[center_22%]',
      alt: 'Organizers, faculty, and participants gathered on stage at closing',
    },
    {
      id: 'archive-10',
      index: '10',
      category: 'hacking',
      categoryLabel: 'Hacking Floor',
      featuredOnHome: true,
      homeSpan: 'lg:col-span-12',
      homeSizes: '(min-width: 1280px) 1216px, 95vw',
      aspectClass: 'aspect-[16/9] lg:aspect-[21/9]',
      thumbSrc: thumb10,
      highSrc: high10,
      originalSrc: orig10,
      origWidth: 1920,
      origHeight: 1080,
      width: 1440,
      height: 810,
      thumbWidth: 720,
      thumbHeight: 405,
      objectPosition: 'object-[center_42%]',
      alt: 'Wide view of teams building inside Segment 01 computer lab during TIC 2K26',
    },
    {
      id: 'archive-11',
      index: '11',
      category: 'stage',
      categoryLabel: 'Stage & Moments',
      featuredOnHome: false,
      thumbSrc: thumb11,
      highSrc: high11,
      originalSrc: orig11,
      origWidth: 1920,
      origHeight: 1080,
      width: 1440,
      height: 810,
      thumbWidth: 720,
      thumbHeight: 405,
      objectPosition: 'object-[center_24%]',
      alt: 'Participants holding certificates with faculty and coordinators on stage',
    },
    {
      id: 'archive-12',
      index: '12',
      category: 'stage',
      categoryLabel: 'Stage & Moments',
      featuredOnHome: false,
      thumbSrc: thumb12,
      highSrc: high12,
      originalSrc: orig12,
      origWidth: 1920,
      origHeight: 1080,
      width: 1440,
      height: 810,
      thumbWidth: 720,
      thumbHeight: 405,
      objectPosition: 'object-[center_22%]',
      alt: 'Participant team receiving recognition and kit on the TIC 2K26 stage',
    },
    {
      id: 'archive-13',
      index: '13',
      category: 'stage',
      categoryLabel: 'Stage & Moments',
      featuredOnHome: false,
      thumbSrc: thumb13,
      highSrc: high13,
      originalSrc: orig13,
      origWidth: 1920,
      origHeight: 1080,
      width: 1440,
      height: 810,
      thumbWidth: 720,
      thumbHeight: 405,
      objectPosition: 'object-[center_22%]',
      alt: 'Welcome presentation with faculty guests at Technocrats Innovation Challenge 2K26',
    },
    {
      id: 'archive-14',
      index: '14',
      category: 'stage',
      categoryLabel: 'Stage & Moments',
      featuredOnHome: false,
      thumbSrc: thumb14,
      highSrc: high14,
      originalSrc: orig14,
      origWidth: 2000,
      origHeight: 1500,
      width: 1440,
      height: 1080,
      thumbWidth: 720,
      thumbHeight: 540,
      objectPosition: 'object-[center_26%]',
      alt: 'Guests and faculty seated on stage at Technocrats Institute of Technology & Science',
    },
  ],
};
