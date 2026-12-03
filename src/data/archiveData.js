/**
 * Centralized Archive Content & Asset Slots
 *
 * IMPORTANT:
 * - Verified 2K26 facts: 36-hour national-level hackathon, 03–05 April 2026, Edition 2K26.
 * - Unprovided official records (winners, participant counts, sponsors, testimonials, photos)
 *   are intentionally marked as reserved slots so zero fabricated data is displayed.
 * - Replace the marked slots below once official assets and records are supplied by the team.
 */

export const CHALLENGE_INTRO = {
  index: '01',
  kicker: 'THE JOURNEY',
  statementLines: ['FROM IDEA', 'TO IMPACT.'],
  narrative:
    'Inside Technocrats Innovation Challenge 2K26 (03—05 April 2026), every project evolved through five distinct engineering phases—from raw problem framing to lasting technical systems.',
  verifiedTags: ['EDITION 2K26', '36-HOUR SPRINT', '03—05 APRIL 2026'],
  journeyStages: [
    {
      id: 'idea',
      step: '01',
      title: 'IDEA',
      caption: 'Problem framing & architecture',
      codeTag: 'PHASE_01 // ARCHITECTURE_INIT',
      meta: 'STRUCTURE: UNIFIED',
    },
    {
      id: 'team',
      step: '02',
      title: 'TEAM',
      caption: 'Cross-disciplinary alignment',
      codeTag: 'PHASE_02 // SQUAD_MESH',
      meta: 'NODES: ALIGNED',
    },
    {
      id: 'build',
      step: '03',
      title: 'BUILD',
      caption: '36-hour rapid engineering',
      codeTag: 'PHASE_03 // 36H_RUNTIME',
      meta: 'SPRINT: 36H',
    },
    {
      id: 'present',
      step: '04',
      title: 'PRESENT',
      caption: 'Live prototype evaluation',
      codeTag: 'PHASE_04 // LIVE_DEMO',
      meta: 'STATE: EVALUATION',
    },
    {
      id: 'innovate',
      step: '05',
      title: 'INNOVATE',
      caption: 'Lasting technical impact',
      codeTag: 'PHASE_05 // SYSTEM_IMPACT',
      meta: 'OUTPUT: ARCHIVED',
    },
  ],
};

export const TECH_ARCHITECTURE_DATA = {
  kicker: 'SYSTEM_FLOW // ARCHITECTURE',
  nodes: [
    {
      id: 'build-tech',
      code: 'SYS.01',
      title: 'BUILDING TECHNOLOGY',
      detail: 'Repos, APIs, hardware stacks & rapid commits',
      snippet: 'git push origin main // v2k26',
    },
    {
      id: 'collab',
      code: 'SYS.02',
      title: 'COLLABORATION',
      detail: 'Cross-functional teams & mentor sync loops',
      snippet: 'squad.sync([eng, design, ai])',
    },
    {
      id: 'innovate',
      code: 'SYS.03',
      title: 'INNOVATION',
      detail: 'Working prototypes ready for live evaluation',
      snippet: 'deploy(solution, { status: "LIVE" })',
    },
  ],
};

export const EXPERIENCE_DATA = {
  index: '02',
  kicker: '02 / 36-HOUR EXPERIENCE',
  heading: 'INSIDE THE 36 HOURS',
  subtitle:
    'Five interactive stages defining the rhythm of the 2K26 edition. Hover or select any panel to inspect.',
  panels: [
    {
      id: 'build',
      number: '01',
      title: 'BUILD',
      headline: 'CODE. TEST. BREAK. REBUILD.',
      tag: '36-HOUR ENGINEERING',
      description:
        'From empty terminals to functioning software and hardware systems—rapid iteration under a national clock.',
      meta: 'COMMIT_STREAM // 36H',
      tone: 'cyan',
    },
    {
      id: 'team',
      number: '02',
      title: 'TEAM',
      headline: 'IDEAS COLLIDE. SOLUTIONS EMERGE.',
      tag: 'COLLABORATIVE VELOCITY',
      description:
        'Engineers, designers, and problem-solvers syncing architectures, debugging edge cases, and shipping together.',
      meta: 'MULTI_AGENT_SQUAD // SYNC',
      tone: 'violet',
    },
    {
      id: 'idea',
      number: '03',
      title: 'IDEA',
      headline: 'FRAME THE RIGHT PROBLEM FIRST.',
      tag: 'SYSTEM ARCHITECTURE',
      description:
        'Sharp scoping and architectural clarity before a single production line of code was committed.',
      meta: 'SPEC_INIT // 03_APR',
      tone: 'accent',
    },
    {
      id: 'present',
      number: '04',
      title: 'PRESENT',
      headline: 'SHOW WHAT YOU BUILT.',
      tag: 'LIVE DEMONSTRATION',
      description:
        'Prototypes evaluated in real time—live demos, technical defense, and direct jury interrogation.',
      meta: 'DEMO_STAGE // LIVE',
      tone: 'cyan',
    },
    {
      id: 'innovate',
      number: '05',
      title: 'INNOVATE',
      headline: 'PROTOTYPES THAT OUTLAST THE CLOCK.',
      tag: 'TECHNICAL LEGACY',
      description:
        'Solutions born during 03—05 April 2026 setting the technical standard for the 2K27 chapter.',
      meta: 'ARCHIVE_LOCK // 2K26',
      tone: 'violet',
    },
  ],
};

export const STATS_DATA = {
  index: '03',
  kicker: '03 / SCALE & ARCHIVE',
  heading: 'THE NUMBERS',
  note: 'Verified format parameters are active below. Unsupplied official 2K26 metrics remain reserved.',
  items: [
    {
      id: 'hours',
      label: 'SPRINT DURATION',
      value: 36,
      suffix: 'H',
      progress: 100,
      verified: true,
      detail: 'Continuous national-level build window',
    },
    {
      id: 'days',
      label: 'EVENT WINDOW',
      value: 3,
      suffix: ' DAYS',
      progress: 100,
      verified: true,
      detail: '03—05 April 2026',
    },
    {
      id: 'edition',
      label: 'EDITION ARCHIVE',
      value: 2026,
      suffix: '',
      progress: 85,
      verified: true,
      detail: 'Technocrats 2K26 Showcase',
    },
    {
      id: 'participants',
      label: 'PARTICIPANTS',
      value: null,
      verified: false,
      detail: 'DATA TO BE ANNOUNCED',
    },
    {
      id: 'teams',
      label: 'TEAMS',
      value: null,
      verified: false,
      detail: 'DATA TO BE ANNOUNCED',
    },
    {
      id: 'projects',
      label: 'PROJECTS',
      value: null,
      verified: false,
      detail: 'DATA TO BE ANNOUNCED',
    },
    {
      id: 'mentors',
      label: 'MENTORS',
      value: null,
      verified: false,
      detail: 'DATA TO BE ANNOUNCED',
    },
    {
      id: 'winners',
      label: 'WINNERS',
      value: null,
      verified: false,
      detail: 'DATA TO BE ANNOUNCED',
    },
  ],
};

export const WINNERS_DATA = {
  index: '04',
  kicker: '04 / PODIUM SHOWCASE',
  heading: 'WINNERS',
  subtitle:
    'Official 2K26 winner showcase slots—replace placeholder metadata and images in src/data/archiveData.js once team assets are provided.',
  entries: [
    {
      id: 'winner-01',
      rank: '01',
      category: 'WINNER',
      achievement: '01 // WINNER — 2K26 EDITION',
      projectTitle: 'OFFICIAL WINNER PROJECT — PLACEHOLDER',
      teamName: 'OFFICIAL TEAM NAME PENDING',
      summary:
        'Reserved spotlight for the 1st-place project of Technocrats Innovation Challenge 2K26. Add verified project summary and winning photo in src/assets/.',
      image: null,
      isPending: true,
    },
    {
      id: 'winner-02',
      rank: '02',
      category: 'RUNNER UP',
      achievement: '02 // RUNNER UP — 2K26 EDITION',
      projectTitle: 'OFFICIAL RUNNER UP PROJECT — PLACEHOLDER',
      teamName: 'OFFICIAL TEAM NAME PENDING',
      summary:
        'Reserved podium entry for the 2nd-place team of Technocrats Innovation Challenge 2K26.',
      image: null,
      isPending: true,
    },
    {
      id: 'winner-03',
      rank: '03',
      category: 'SECOND RUNNER UP',
      achievement: '03 // SECOND RUNNER UP — 2K26 EDITION',
      projectTitle: 'OFFICIAL SECOND RUNNER UP — PLACEHOLDER',
      teamName: 'OFFICIAL TEAM NAME PENDING',
      summary:
        'Reserved podium entry for the 3rd-place team of Technocrats Innovation Challenge 2K26.',
      image: null,
      isPending: true,
    },
  ],
};

export const GALLERY_DATA = {
  index: '05',
  kicker: '05 / VISUAL ARCHIVE',
  heading: 'HACKATHON GALLERY',
  subtitle:
    'Asymmetric editorial gallery prepared for official 2K26 photography in src/assets/.',
  frames: [
    {
      id: 'gal-01',
      code: 'IMG_01 // LARGE_FEATURE',
      caption: 'Opening Floor & National Kickoff — Official Photo Slot',
      src: null,
    },
    {
      id: 'gal-02',
      code: 'IMG_02 // DETAIL',
      caption: 'Rapid Prototyping & Debugging — Official Photo Slot',
      src: null,
    },
    {
      id: 'gal-03',
      code: 'IMG_03 // WIDE_FRAME',
      caption: '36-Hour Engineering Floor — Official Photo Slot',
      src: null,
    },
    {
      id: 'gal-04',
      code: 'IMG_04 // PORTRAIT',
      caption: 'Mentor Review & Architecture — Official Photo Slot',
      src: null,
    },
    {
      id: 'gal-05',
      code: 'IMG_05 // FINALS_STAGE',
      caption: 'Live Demos & Closing Stage — Official Photo Slot',
      src: null,
    },
  ],
};

export const SPONSORS_DATA = {
  index: '06',
  kicker: '06 / PARTNERS & SUPPORT',
  heading: 'POWERED BY INNOVATION',
  subtitle:
    'Partners & Support slots reserved for official 2K26 sponsor logos and ecosystem collaborators.',
  marqueeForward: [
    'PARTNERS & SUPPORT // 2K26',
    'TECHNOCRATS INNOVATION CHALLENGE',
    'MONOCHROME TO COLOR // HOVER ILLUMINATION',
    '36-HOUR NATIONAL HACKATHON',
  ],
  marqueeReverse: [
    'ECOSYSTEM SLOT // RESERVED',
    '03—05 APRIL 2026',
    'ARCHIVE VERIFIED EDITION',
    'BUILDING THE 2K27 CHAPTER',
  ],
  partners: [
    { id: 'sp-01', name: 'PARTNER SLOT 01', tier: 'TITLE PARTNER // PLACEHOLDER', logo: null },
    { id: 'sp-02', name: 'PARTNER SLOT 02', tier: 'PLATINUM SUPPORT // PLACEHOLDER', logo: null },
    { id: 'sp-03', name: 'PARTNER SLOT 03', tier: 'GOLD SUPPORT // PLACEHOLDER', logo: null },
    { id: 'sp-04', name: 'PARTNER SLOT 04', tier: 'TRACK PARTNER // PLACEHOLDER', logo: null },
    { id: 'sp-05', name: 'PARTNER SLOT 05', tier: 'COMMUNITY SUPPORT // PLACEHOLDER', logo: null },
    { id: 'sp-06', name: 'PARTNER SLOT 06', tier: 'ECOSYSTEM SUPPORT // PLACEHOLDER', logo: null },
  ],
};

export const TESTIMONIALS_DATA = {
  index: '07',
  kicker: '07 / VOICES',
  heading: 'WHAT THEY EXPERIENCED',
  subtitle:
    'Participant and mentor experiences will be added here once verified reflections are published.',
  quotes: [
    {
      id: 'quote-01',
      index: '01',
      quote:
        'Participant experiences will be added here once official 2K26 reflections are published in the archive.',
      author: 'PARTICIPANT EXPERIENCE // RESERVED',
      role: 'BUILDER PERSPECTIVE SLOT',
      avatar: null,
      isPending: true,
    },
    {
      id: 'quote-02',
      index: '02',
      quote:
        'Mentor and jury feedback will be added here once official 2K26 evaluation notes are supplied.',
      author: 'MENTOR & JURY // RESERVED',
      role: 'TECHNICAL EVALUATION SLOT',
      avatar: null,
      isPending: true,
    },
    {
      id: 'quote-03',
      index: '03',
      quote:
        'Finalist reflections from the 36-hour sprint will populate this card once curated by the team.',
      author: 'FINALIST STORY // RESERVED',
      role: '2K26 SHOWCASE SLOT',
      avatar: null,
      isPending: true,
    },
  ],
};

export const TIMELINE_DATA = {
  index: '08',
  kicker: '08 / CHRONOLOGY',
  heading: 'EVENT TIMELINE',
  subtitle:
    'Progressive milestone chronology of the Technocrats Innovation Challenge 2K26.',
  stages: [
    {
      id: 'registration',
      step: '01',
      title: 'REGISTRATION',
      window: 'PRE-EVENT PHASE',
      meta: 'PHASE_01 // INTAKE',
      detail: 'Participant applications and initial challenge onboarding.',
    },
    {
      id: 'idea-submission',
      step: '02',
      title: 'IDEA SUBMISSION',
      window: 'PRE-EVENT PHASE',
      meta: 'PHASE_02 // PROPOSAL',
      detail: 'Problem framing, solution proposals, and technical architecture.',
    },
    {
      id: 'team-formation',
      step: '03',
      title: 'TEAM FORMATION',
      window: '03 APRIL 2026',
      meta: 'PHASE_03 // SQUAD_SYNC',
      detail: 'Cross-disciplinary builders aligned for the national sprint.',
    },
    {
      id: 'hackathon',
      step: '04',
      title: 'HACKATHON',
      window: '03—05 APRIL 2026',
      meta: 'PHASE_04 // 36H_BUILD',
      detail: '36-hour continuous engineering, iteration, and prototyping.',
    },
    {
      id: 'presentation',
      step: '05',
      title: 'PRESENTATION',
      window: '05 APRIL 2026',
      meta: 'PHASE_05 // LIVE_DEMO',
      detail: 'Working prototypes presented live to the technical jury.',
    },
    {
      id: 'evaluation',
      step: '06',
      title: 'EVALUATION',
      window: '05 APRIL 2026',
      meta: 'PHASE_06 // REVIEW',
      detail: 'Assessment across engineering quality, originality, and execution.',
    },
    {
      id: 'winners',
      step: '07',
      title: 'WINNERS',
      window: '05 APRIL 2026',
      meta: 'PHASE_07 // HONORS',
      detail: 'Official recognition of the 2K26 winning innovations.',
    },
  ],
};

export const FINAL_CTA_DATA = {
  kicker: 'NEXT EDITION // 2K27',
  headingLines: ['THE NEXT CHAPTER', 'STARTS HERE.'],
  supportingText:
    'The 2K26 archive is only the foundation. Technocrats Innovation Challenge 2K27 is approaching—new builders, new challenges, and the next 36-hour frontier.',
  eventLabel: 'Technocrats Innovation Challenge 2K27',
  ctaLabel: '2K27 — COMING SOON',
  ctaActiveMessage: 'COMING SOON — 2K27 registration link is not open yet.',
};
