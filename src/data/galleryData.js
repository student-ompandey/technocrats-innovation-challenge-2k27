import archive01 from '../assets/gallery/archive-01.webp';
import archive02 from '../assets/gallery/archive-02.webp';
import archive03 from '../assets/gallery/archive-03.webp';
import archive04 from '../assets/gallery/archive-04.webp';
import archive05 from '../assets/gallery/archive-05.webp';
import archive06 from '../assets/gallery/archive-06.webp';
import archive07 from '../assets/gallery/archive-07.webp';
import archive08 from '../assets/gallery/archive-08.webp';
import archive09 from '../assets/gallery/archive-09.webp';

/**
 * Curated TIC 2K26 Gallery Archive
 * Imports only the 9 selected official photographs for optimal bundle performance.
 * Metadata uses strictly neutral archive identifiers without invented context.
 */
export const GALLERY_ARCHIVE = {
  index: '05',
  kicker: 'THE ARCHIVE',
  heading: '36 HOURS. ONE CONTINUOUS BUILD.',
  subtitle:
    'A visual record of the people, ideas, energy and moments that shaped TIC 2K26.',
  closingMark: 'ARCHIVE // TIC 2K26',
  items: [
    {
      id: 'archive-01',
      code: 'ARCHIVE_01',
      tag: 'TIC // 2K26',
      src: archive01,
      width: 1440,
      height: 810,
      alt: 'Technocrats Innovation Challenge 2K26 — participants working across the main lab floor',
      aspectClass: 'aspect-[4/3] sm:aspect-[16/9]',
      objectPosition: 'object-[center_35%]',
      weight: 'featured',
      direction: 'up',
    },
    {
      id: 'archive-02',
      code: 'ARCHIVE_02',
      tag: 'TIC // 2K26',
      src: archive02,
      width: 1440,
      height: 810,
      alt: 'Technocrats Innovation Challenge 2K26 — developers collaborating at laptops',
      aspectClass: 'aspect-[16/10]',
      objectPosition: 'object-[center_25%]',
      weight: 'offset',
      direction: 'right',
    },
    {
      id: 'archive-03',
      code: 'ARCHIVE_03',
      tag: 'TIC // 2K26',
      src: archive03,
      width: 1440,
      height: 664,
      alt: 'Technocrats Innovation Challenge 2K26 — hardware prototype inspection at team desk',
      aspectClass: 'aspect-[2/1] sm:aspect-[16/9]',
      objectPosition: 'object-[center_25%]',
      weight: 'offset',
      direction: 'up',
    },
    {
      id: 'archive-04',
      code: 'ARCHIVE_04',
      tag: 'TIC // 2K26',
      src: archive04,
      width: 1440,
      height: 810,
      alt: 'Technocrats Innovation Challenge 2K26 — wide hall session and stage presentation',
      aspectClass: 'aspect-[16/9]',
      objectPosition: 'object-[center_40%]',
      weight: 'wide',
      direction: 'left',
    },
    {
      id: 'archive-05',
      code: 'ARCHIVE_05',
      tag: 'TIC // 2K26',
      src: archive05,
      width: 1440,
      height: 810,
      alt: 'Technocrats Innovation Challenge 2K26 — teams coding across workstation rows',
      aspectClass: 'aspect-[16/10]',
      objectPosition: 'object-[center_30%]',
      weight: 'editorial',
      direction: 'up',
    },
    {
      id: 'archive-06',
      code: 'ARCHIVE_06',
      tag: 'TIC // 2K26',
      src: archive06,
      width: 1440,
      height: 810,
      alt: 'Technocrats Innovation Challenge 2K26 — focused engineering session in lab',
      aspectClass: 'aspect-[16/10]',
      objectPosition: 'object-[center_30%]',
      weight: 'editorial',
      direction: 'right',
    },
    {
      id: 'archive-07',
      code: 'ARCHIVE_07',
      tag: 'TIC // 2K26',
      src: archive07,
      width: 1440,
      height: 810,
      alt: 'Technocrats Innovation Challenge 2K26 — stage recognition moment',
      aspectClass: 'aspect-[16/10]',
      objectPosition: 'object-[center_20%]',
      weight: 'editorial',
      direction: 'left',
    },
    {
      id: 'archive-08',
      code: 'ARCHIVE_08',
      tag: 'TIC // 2K26',
      src: archive08,
      width: 1440,
      height: 958,
      alt: 'Technocrats Innovation Challenge 2K26 — team holding certificates on stage',
      aspectClass: 'aspect-[4/3] sm:aspect-[3/2]',
      objectPosition: 'object-[center_20%]',
      weight: 'immersive',
      direction: 'up',
    },
    {
      id: 'archive-09',
      code: 'ARCHIVE_09',
      tag: 'TIC // 2K26',
      src: archive09,
      width: 1280,
      height: 960,
      alt: 'Technocrats Innovation Challenge 2K26 — group closing moment on stage',
      aspectClass: 'aspect-[4/3]',
      objectPosition: 'object-[center_22%]',
      weight: 'closing',
      direction: 'up',
    },
  ],
};
