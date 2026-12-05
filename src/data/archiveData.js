/**
 * Verified TIC 2K26 Archive Content
 * Uses only verified event dates, scale figures, activities, and timeline milestones.
 */

export const CHALLENGE_INTRO = {
  eyebrow: 'How It Unfolded',
  heading: 'From raw idea to working prototype.',
  narrative:
    'Across three days from 03 to 05 April 2026, student teams progressed from problem framing and team alignment to 36 hours of rapid engineering and live evaluation.',
  verifiedTags: ['TIC 2K26', '36-Hour Sprint', '03–05 April 2026'],
  journeyStages: [
    {
      id: 'idea',
      step: '01',
      title: 'Idea',
      caption: 'Problem framing and solution architecture.',
    },
    {
      id: 'team',
      step: '02',
      title: 'Team',
      caption: 'Cross-disciplinary builder alignment.',
    },
    {
      id: 'build',
      step: '03',
      title: 'Build',
      caption: '36-hour rapid engineering and debugging.',
    },
    {
      id: 'present',
      step: '04',
      title: 'Present',
      caption: 'Live prototype evaluation before the jury.',
    },
    {
      id: 'innovate',
      step: '05',
      title: 'Innovate',
      caption: 'Lasting systems and technical momentum.',
    },
  ],
};

export const EXPERIENCE_DATA = {
  eyebrow: 'The 36-Hour Experience',
  heading: 'Built around collaboration, mentorship, and execution.',
  narrative:
    'Within a 3-day event structure, teams balanced continuous software and hardware prototyping with three structured mentorship rounds, alongside music jamming, gaming, and recharge sessions.',
  pillars: [
    {
      id: 'team-build',
      tag: 'Collaboration',
      title: 'Team Building',
      detail: 'Cross-functional builders coordinating architecture, design, and engineering tasks.',
    },
    {
      id: 'rapid-eng',
      tag: '36 Hours',
      title: 'Rapid Engineering',
      detail: 'Continuous prototyping, integration, and testing throughout the 36-hour sprint.',
    },
    {
      id: 'mentorship',
      tag: 'Guidance',
      title: '3 Mentorship Rounds',
      detail: 'Structured technical checkpoints helping teams sharpen feasibility and execution.',
    },
    {
      id: 'relaxation',
      tag: 'Community',
      title: 'Jamming & Gaming',
      detail: 'Music jamming, gaming breaks, and relaxation sessions sustaining energy across 3 days.',
    },
  ],
};

export const STATS_DATA = {
  eyebrow: 'By the Numbers',
  heading: 'Scale of the 2K26 edition.',
  subtitle:
    'Verified participation and format milestones from Technocrats Innovation Challenge 2K26.',
  metrics: [
    {
      id: 'teams-registered',
      value: 180,
      label: 'Teams Registered',
      detail: 'National-level registrations',
      accent: true,
    },
    {
      id: 'teams-shortlisted',
      value: 50,
      label: 'Teams Shortlisted',
      detail: 'Selected for the 36-hour sprint',
    },
    {
      id: 'students',
      value: 900,
      suffix: '+',
      label: 'Students Benefited',
      detail: 'Participants reached across the challenge',
    },
    {
      id: 'coordinators',
      value: 300,
      suffix: '+',
      label: 'Coordinators & Volunteers',
      detail: 'Student organizing team',
    },
    {
      id: 'prize-pool',
      prefix: '₹',
      value: 200000,
      format: 'indian',
      label: 'Prize Pool',
      detail: 'Total 2K26 prize pool',
      accent: true,
    },
    {
      id: 'duration',
      value: 36,
      suffix: 'H',
      label: 'Continuous Hackathon',
      detail: '3-day format • 3 mentorship rounds',
    },
  ],
};

export const TIMELINE_DATA = {
  eyebrow: 'Event Chronology',
  heading: 'Three days in sequence.',
  subtitle: 'Milestone timeline from registration through final prototype evaluation.',
  stages: [
    {
      id: 'registration',
      step: '01',
      title: 'Registration',
      window: 'Pre-Event',
      detail: 'Participant applications and initial challenge onboarding.',
    },
    {
      id: 'idea-submission',
      step: '02',
      title: 'Idea Submission',
      window: 'Pre-Event',
      detail: 'Problem framing, proposals, and technical architecture review.',
    },
    {
      id: 'team-formation',
      step: '03',
      title: 'Team Formation',
      window: '03 April 2026',
      detail: 'Cross-disciplinary teams aligned on campus for kickoff.',
    },
    {
      id: 'hackathon',
      step: '04',
      title: '36-Hour Hackathon',
      window: '03–05 April 2026',
      detail: 'Continuous engineering, mentorship rounds, and prototyping.',
    },
    {
      id: 'presentation',
      step: '05',
      title: 'Presentation & Evaluation',
      window: '05 April 2026',
      detail: 'Live prototype demonstrations assessed by the technical jury.',
    },
  ],
};

export const FINAL_CTA_DATA = {
  eyebrow: 'Next Edition • 2K27',
  heading: 'Ready for the next chapter.',
  supportingText:
    'Technocrats Innovation Challenge 2K26 laid the groundwork. Preparations for the 2K27 edition are underway.',
  ctaLabel: '2K27 — Coming Soon',
  ctaNote: '2K27 registration portal is not open yet.',
};
