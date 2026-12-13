import type { EngineeringPillar } from '@/domain/studio/types';

export const ARCHITECTURE_PILLARS: readonly EngineeringPillar[] = [
  {
    id: 'state-lld',
    index: '01',
    title: 'Clean LLD & State Machines',
    summary:
      'Every player controller, enemy brain, and game flow is decomposed into single-responsibility components, explicit state machines, and thin interfaces—eliminating tangled monoliths.',
    patterns: ['State Pattern', 'Component Composition', 'Dependency Inversion'],
  },
  {
    id: 'data-driven',
    index: '02',
    title: 'Data-Driven Design',
    summary:
      'From obstacle spawn waves in Unparallel 2D to Crests and enemy archetypes in Project DD, behavior scales through ScriptableObject flyweights and custom Editor tooling.',
    patterns: ['Flyweight SOs', 'Event Bus / Observer', 'Custom Editor Drawers'],
  },
  {
    id: 'algorithmic-craft',
    index: '03',
    title: 'Algorithmic Depth',
    summary:
      'Games deserve real computer science under the hood: BFS state-space solvers for guaranteed-solvable hints, zero-GC object pools, and <1ms in-place room resets.',
    patterns: ['BFS State Solver', 'Object Pooling', 'IResettable Rooms'],
  },
  {
    id: 'minimalist-juice',
    index: '04',
    title: 'Minimalist Silhouettes & Juice',
    summary:
      'Bold geometric readability paired with tactile micro-feedback—hit-stop freeze frames, hit-flash, squash-and-stretch, diegetic UI, and responsive camera framing.',
    patterns: ['Hit-Stop & Flash', 'Diegetic Feedback', 'Cinemachine Framing'],
  },
] as const;
