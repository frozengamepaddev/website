import type { StudioProfile } from '@/domain/studio/types';

export const STUDIO_PROFILE: StudioProfile = {
  name: 'Frozen Gamepad Studios',
  shortName: 'Frozen Gamepad',
  tagline: 'Precision 2D games engineered below zero.',
  subTagline:
    'Independent studio crafting tactile arcade action, deterministic grid puzzles, and minimalist precision platformers—built on clean systems architecture and uncompromising game feel.',
  foundedYear: 2023,
  locationPlaceholder: 'India · Independent Remote Studio',
  emailPlaceholder: 'hello@frozengamepad.dev',
  pressEmailPlaceholder: 'press@frozengamepad.dev',
  repoUrl: 'https://github.com/frozengamepaddev/website',
  aboutParagraphs: [
    'Frozen Gamepad Studios is an independent game development studio focused on tight mechanics, readable silhouettes, and systems-first engineering. Every title starts as a crisp mechanical hypothesis—prototyped rapidly, stress-tested under constraints, and refined until every frame of movement feels deliberate.',
    'What began in 2023 with foundational 2D/3D Unity experiments evolved into shipped mobile releases—Unparallel 2D and Gravity Board 2D—and now drives our flagship Unity 6 Metroidvania work-in-progress. Across every project, we treat game architecture with the same rigor as game feel: state machines, ScriptableObject flyweights, algorithmic solvers, and zero-bloat loops.',
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@frozengamepaddev',
      url: 'https://github.com/frozengamepaddev',
      isPlaceholder: false,
    },
    {
      id: 'google-play',
      label: 'Google Play',
      handle: 'Frozen Gamepad Studios (Link Coming Soon)',
      url: '#games',
      isPlaceholder: true,
    },
    {
      id: 'itch',
      label: 'itch.io',
      handle: 'frozengamepad.itch.io (Placeholder)',
      url: '#contact',
      isPlaceholder: true,
    },
    {
      id: 'x',
      label: 'X / Twitter',
      handle: '@frozengamepad (Placeholder)',
      url: '#contact',
      isPlaceholder: true,
    },
    {
      id: 'discord',
      label: 'Discord Community',
      handle: 'discord.gg/frozengamepad (Placeholder)',
      url: '#contact',
      isPlaceholder: true,
    },
  ],
} as const;
