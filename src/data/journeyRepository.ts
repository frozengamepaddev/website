import type { TimelineMilestone } from '@/domain/studio/types';

export const JOURNEY_TIMELINE: readonly TimelineMilestone[] = [
  {
    id: '2023-foundations',
    period: '2023',
    phase: 'Foundations',
    title: 'Core Gameplay & Simulation Roots',
    description:
      'Started the indie journey building foundational Unity mechanics—movement controllers, kitchen-loop time management, and event-driven 2D platformer simulations.',
    projects: ['Kitchen Chaos Study', 'Early Movement & Platformer Studies'],
  },
  {
    id: '2024-systems',
    period: '2024',
    phase: 'Systems Craft',
    title: 'UI Architecture & Grid Tooling',
    description:
      'Shifted focus toward reusable architecture: custom UI frameworks, ScriptableObject shape catalogs, and custom Unity Editor drawers for rapid puzzle authoring.',
    projects: ['UIDemoProject', 'BlockPuzzle'],
  },
  {
    id: '2025-jams',
    period: '2025',
    phase: 'Experimentation',
    title: 'Game Jams & Physics R&D',
    description:
      'Stress-tested rapid prototyping in Kenney Jam 2025 with custom gravity puzzles, alongside 3D physics sandboxes and focused 2D combat experiments.',
    projects: ['Kenney Jam 2025 (2D)', 'Gravity Gun 3D', '2D Combat Prototypes'],
  },
  {
    id: '2026-releases',
    period: '2026',
    phase: 'Shipped & Scaling',
    title: 'Two Released Titles & Next-Gen Metroidvania',
    description:
      'Shipped Unparallel 2D and Gravity Board 2D—complete with rule-based spawners, live BFS hint solvers, and Google Play Games—while ramping up Project DD on Unity 6.',
    projects: ['Unparallel 2D (Released)', 'Gravity Board 2D (Released)', 'Project DD (In Dev)'],
  },
] as const;
