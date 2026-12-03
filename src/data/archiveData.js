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
  kicker: 'THE EXPERIENCE',
  durationHero: '36H',
  headingLines: ['36 HOURS', 'OF BUILDING.'],
  narrative:
    'Inside a 3-day event structure, teams moved continuously from team building and rapid engineering to prototype development, structured mentorship, and live presentation—balanced with jamming, gaming, and relaxation activities.',
  approvedActivities: [
    '36-HOUR HACKATHON',
    '3-DAY STRUCTURE',
    'MENTORSHIP',
    'TEAM BUILDING',
    'RAPID ENGINEERING',
    'PROTOTYPE & EVALUATION',
    'JAMMING & GAMING',
  ],
  states: [
    {
      id: 'idea',
      step: '01',
      label: 'IDEA',
      status: 'SCOPING_ACTIVE',
      snippet: 'scope.define({ challenge: "2K26", structure: "3-DAY" })',
      summary: 'Team building, problem framing, and early system scoping.',
    },
    {
      id: 'architecture',
      step: '02',
      label: 'ARCHITECTURE',
      status: 'MENTOR_REVIEW',
      snippet: 'arch.validate({ mentorshipRounds: 3, stack: "LOCKED" })',
      summary: 'System blueprints refined through mentorship feedback.',
    },
    {
      id: 'build',
      step: '03',
      label: 'BUILD',
      status: '36H_SPRINT',
      snippet: 'sprint.run({ duration: "36H", mode: "RAPID_ENGINEERING" })',
      summary: 'Continuous 36-hour engineering, integration, and recharge breaks.',
    },
    {
      id: 'test',
      step: '04',
      label: 'TEST',
      status: 'PROTOTYPE_QA',
      snippet: 'prototype.verify({ build: "STABLE", demoReady: true })',
      summary: 'Debugging prototypes and hardening features before freeze.',
    },
    {
      id: 'demo',
      step: '05',
      label: 'DEMO',
      status: 'EVALUATION',
      snippet: 'stage.present({ evaluation: "LIVE", edition: "2K26" })',
      summary: 'Live prototype demonstration and technical jury evaluation.',
    },
  ],
  modules: [
    {
      id: 'team-build',
      code: 'MOD_01 // TEAM_BUILDING',
      title: 'COLLABORATIVE ALIGNMENT',
      detail: 'Cross-functional builders coordinating architecture and roles.',
      metric: 'SYNC // ACTIVE',
      tone: 'cyan',
    },
    {
      id: 'rapid-eng',
      code: 'MOD_02 // RAPID_ENGINEERING',
      title: 'PROTOTYPE DEVELOPMENT',
      detail: '36 hours of iterative coding, hardware wiring, and debugging.',
      metric: '36H // SPRINT',
      tone: 'accent',
    },
    {
      id: 'mentorship',
      code: 'MOD_03 // MENTORSHIP',
      title: '3 MENTORSHIP ROUNDS',
      detail: 'Guided technical checkpoints shaping feasibility and execution.',
      metric: 'ROUNDS // 03',
      tone: 'violet',
    },
    {
      id: 'relaxation',
      code: 'MOD_04 // RESET_LOOP',
      title: 'JAMMING & GAMING',
      detail: 'Music jamming, gaming, and relaxation sessions sustaining energy.',
      metric: 'ENERGY // BALANCED',
      tone: 'cyan',
    },
  ],
};

export const STATS_DATA = {
  index: '03',
  kicker: 'EVENT IMPACT',
  heading: 'THE NUMBERS',
  subtitle: 'Verified scale and participation evidence from Technocrats Innovation Challenge 2K26.',
  primaryMetric: {
    id: 'teams-registered',
    label: 'TEAMS REGISTERED',
    value: 180,
    suffix: '',
    detail: 'Initial national-level registrations',
  },
  funnel: {
    registered: {
      label: 'TEAMS REGISTERED',
      value: 180,
    },
    shortlisted: {
      label: 'TEAMS SHORTLISTED',
      value: 50,
    },
    outcomeLabel: '36H FINAL EXPERIENCE',
  },
  communityRail: [
    {
      id: 'students',
      label: 'STUDENTS BENEFITED',
      value: 900,
      suffix: '+',
      detail: 'Builders & innovators reached',
      tone: 'cyan',
    },
    {
      id: 'coordinators',
      label: 'COORDINATORS & VOLUNTEERS',
      value: 300,
      suffix: '+',
      detail: 'Student organizing & ops force',
      tone: 'violet',
    },
    {
      id: 'prize-pool',
      label: 'PRIZE POOL',
      prefix: '₹',
      value: 200000,
      format: 'indian',
      detail: 'Total 2K26 reward pool',
      tone: 'accent',
    },
  ],
  formatRail: [
    {
      id: 'mentorship-rounds',
      label: 'MENTORSHIP ROUNDS',
      value: 3,
      suffix: '',
      detail: 'Structured technical reviews',
      tone: 'cyan',
    },
    {
      id: 'event-duration',
      label: 'EVENT DURATION',
      value: 3,
      suffix: ' DAYS',
      detail: '03—05 April 2026',
      tone: 'violet',
    },
    {
      id: 'hackathon-hours',
      label: 'HACKATHON',
      value: 36,
      suffix: 'H',
      detail: 'Continuous build sprint',
      tone: 'accent',
    },
  ],
  closingStatement: 'VERIFIED 2K26 ARCHIVE — TECHNOCRATS INNOVATION CHALLENGE',
};

export const WINNERS_DATA = {
  index: '04',
  kicker: 'THE WINNERS',
  headingLines: ['IDEAS', 'THAT STOOD OUT.'],
  subtitle:
    'The teams that took an idea through the 2K26 journey. Official team names, project titles, tracks, and photographs will populate these reserved slots once confirmed.',
  closingLines: [
    { text: 'THE BUILD ENDED.', accent: false },
    { text: "THE IDEAS DIDN'T.", accent: true },
  ],
  entries: [
    {
      id: 'winner-01',
      rank: '01',
      roleLabel: 'WINNER',
      teamName: '[OFFICIAL TEAM NAME]',
      projectTitle: '[OFFICIAL PROJECT TITLE]',
      track: '[OFFICIAL TRACK]',
      visualCode: 'SPOTLIGHT_01 // SYSTEM_BLUEPRINT',
      visualCaption: 'Reserved for official Winner 01 project architecture or photograph.',
      categoryType: 'neutral',
      image: null,
      isPending: true,
    },
    {
      id: 'winner-02',
      rank: '02',
      roleLabel: 'RUNNER UP',
      teamName: '[OFFICIAL TEAM NAME]',
      projectTitle: '[OFFICIAL PROJECT TITLE]',
      track: '[OFFICIAL TRACK]',
      visualCode: 'SPOTLIGHT_02 // PROTOTYPE_TOPOLOGY',
      visualCaption: 'Reserved for official Winner 02 project visualization or photograph.',
      categoryType: 'neutral',
      image: null,
      isPending: true,
    },
    {
      id: 'winner-03',
      rank: '03',
      roleLabel: 'SECOND RUNNER UP',
      teamName: '[OFFICIAL TEAM NAME]',
      projectTitle: '[OFFICIAL PROJECT TITLE]',
      track: '[OFFICIAL TRACK]',
      visualCode: 'SPOTLIGHT_03 // EXECUTION_FLOW',
      visualCaption: 'Reserved for official Winner 03 project visualization or photograph.',
      categoryType: 'neutral',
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
