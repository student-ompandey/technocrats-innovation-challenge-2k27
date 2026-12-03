/**
 * Hero Section Data & Innovation Network Configuration
 * Uses only verified past-edition details.
 */

export const HERO_DATA = {
  topLabel: 'TECHNOCRATS INNOVATION CHALLENGE',
  editionBadge: 'PAST EDITION • 2K26',
  headlineLines: [
    { id: 'line-1', text: 'TECHNOCRATS', tone: 'ink', motionType: 'up', offsetClass: '' },
    {
      id: 'line-2',
      text: 'INNOVATION',
      tone: 'cyan',
      motionType: 'glow',
      offsetClass: 'sm:pl-[5%] lg:pl-[7%]',
    },
    {
      id: 'line-3',
      text: 'CHALLENGE.',
      tone: 'ink',
      motionType: 'slide',
      offsetClass: 'sm:pl-[2%] lg:pl-[3%]',
    },
  ],
  subtitle:
    'A look back at the ideas, teams and innovations that shaped the past edition.',
  ctaLabel: 'EXPLORE THE EXPERIENCE',
  ctaHref: '#intro',
  comingSoonTag: '2K27 — COMING SOON',
  visualMeta: {
    code: 'SYSTEM / 01',
    duration: 'BUILD / 36H',
    dates: '03—05 APR 2026',
    format: '2K26 ARCHIVE',
  },
  codeSnippets: [
    'const architecture = compile(ideas, { hours: 36 });',
    'await network.sync(["IDEA", "CODE", "AI", "TEAM"]);',
    'prototype.deploy({ target: "LIVE_DEMO", edition: "2K26" });',
  ],
  networkNodes: [
    {
      id: 'tech',
      label: 'TECH',
      role: 'CORE ENGINE // 2K26',
      snippet: 'sys.boot("TIC_2K26", { hours: 36 })',
      x: 200,
      y: 195,
      isCore: true,
    },
    {
      id: 'idea',
      label: 'IDEA',
      role: 'NODE 01 // PROBLEM FRAMING',
      snippet: 'const problem = defineChallenge();',
      x: 84,
      y: 88,
    },
    {
      id: 'code',
      label: 'CODE',
      role: 'NODE 02 // RAPID BUILD',
      snippet: 'git commit -m "prototype-v1"',
      x: 320,
      y: 94,
    },
    {
      id: 'ai',
      label: 'AI',
      role: 'NODE 03 // INTELLIGENT SYSTEMS',
      snippet: 'model.infer(architecture)',
      x: 332,
      y: 278,
    },
    {
      id: 'team',
      label: 'TEAM',
      role: 'NODE 04 // COLLABORATION',
      snippet: 'sync(design, engineering, pitch)',
      x: 72,
      y: 282,
    },
    {
      id: 'product',
      label: 'PRODUCT',
      role: 'NODE 05 // LIVE PROTOTYPE',
      snippet: 'deploy(liveDemo, "03-05 APR")',
      x: 200,
      y: 344,
    },
  ],
};
