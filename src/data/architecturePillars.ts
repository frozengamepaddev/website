import type { EngineeringPillar } from '@/domain/studio/types';

export const ARCHITECTURE_PILLARS: readonly EngineeringPillar[] = [
  {
    id: 'responsive-feel',
    index: '01',
    title: 'Controls First',
    summary:
      'Every project begins by tuning movement, timing, and feedback until a single jump, slide, or turn feels effortless and predictable.',
    patterns: ['Tight Input', 'Hit-Stop & Flash', 'Diegetic Cues'],
  },
  {
    id: 'readable-visuals',
    index: '02',
    title: 'Clarity Over Clutter',
    summary:
      'Strong silhouettes, calm palettes, and clean framing let players read hazards and puzzle states at a glance without visual noise.',
    patterns: ['Minimalist Art', 'Clean Silhouettes', 'Smart Framing'],
  },
  {
    id: 'fair-systems',
    index: '03',
    title: 'Fair, Solvable Design',
    summary:
      'Whether it is a live puzzle solver guaranteeing optimal hints in Gravity Board 2D or fair obstacle pacing in Unparallel 2D, players can trust the rules.',
    patterns: ['BFS Puzzle Solver', 'Paced Difficulty', 'Instant Resets'],
  },
  {
    id: 'clean-craft',
    index: '04',
    title: 'Built to Last',
    summary:
      'Under the hood, we keep our Unity codebases modular and data-driven so we can iterate quickly, ship reliably, and polish without fighting spaghetti code.',
    patterns: ['State Machines', 'Data-Driven Assets', 'Object Pooling'],
  },
] as const;
