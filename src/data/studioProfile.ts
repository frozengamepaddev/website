import type { StudioProfile } from '@/domain/studio/types';

export const STUDIO_PROFILE: StudioProfile = {
  name: 'Frozen Gamepad Studios',
  shortName: 'Frozen Gamepad',
  tagline: 'Handcrafted 2D games built for precision and play.',
  subTagline:
    'We are an independent studio making focused arcade, puzzle, and action-platformer games—obsessing over tight controls, clear visuals, and mechanics that reward mastery.',
  foundedYear: 2023,
  locationPlaceholder: 'India · Independent Studio',
  emailPlaceholder: 'hello@frozengamepad.dev',
  pressEmailPlaceholder: 'press@frozengamepad.dev',
  repoUrl: 'https://github.com/frozengamepaddev/website',
  aboutParagraphs: [
    'Frozen Gamepad Studios started in 2023 with a simple belief: great indie games do not need sprawling scope—they need a memorable core mechanic that feels unmistakably good in your hands.',
    'From early prototypes and game jams to our first two released mobile titles—Unparallel 2D and Gravity Board 2D—we build every project from the ground up in Unity with clean architecture, readable minimalist art, and careful attention to game feel. Right now, our focus is on our next chapter: a 2D Metroidvania built on Unity 6.',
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
      handle: 'Store page coming soon',
      url: '#games',
      isPlaceholder: true,
    },
    {
      id: 'itch',
      label: 'itch.io',
      handle: 'frozengamepad.itch.io',
      url: '#contact',
      isPlaceholder: true,
    },
    {
      id: 'x',
      label: 'X / Twitter',
      handle: '@frozengamepad',
      url: '#contact',
      isPlaceholder: true,
    },
    {
      id: 'discord',
      label: 'Discord',
      handle: 'Community server coming soon',
      url: '#contact',
      isPlaceholder: true,
    },
  ],
} as const;
