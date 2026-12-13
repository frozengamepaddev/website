import type { GameProject } from '@/domain/studio/types';

/**
 * Single source of truth for all Frozen Gamepad Studios titles.
 * To add your live store URLs for Unparallel 2D and Gravity Board 2D later,
 * update the `storeLinks` array and flip `isPlaceholder` to `false`.
 */
export const GAMES_REPOSITORY: readonly GameProject[] = [
  {
    slug: 'unparallel-2d',
    title: 'Unparallel 2D',
    subtitle: 'One-Touch Momentum Arcade Flyer',
    status: 'released',
    year: '2026',
    genre: 'Arcade Action · Endless Flyer',
    platforms: ['Android', 'Mobile'],
    engine: 'Unity 2D · C#',
    featured: true,
    shortPitch:
      'Thread the needle through spinning blades, shifting wind currents, and rock clusters in a razor-sharp one-touch arcade gauntlet.',
    overview:
      'Unparallel 2D strips endless arcade flight down to pure momentum control and spatial reading. Hold to ascend, release to dive, and chain risk-reward coin lines while an adaptive rule-based director escalates obstacle patterns, hazards, and powerup windows.',
    coreLoop: [
      'Hold-and-release vertical flight physics with responsive acceleration and pitch feedback.',
      'Weave past rotating blades, rock clusters, shifting wind zones, and ribbon barriers.',
      'Trigger Guard Shields, Power surges, and Coin Magnets with diegetic on-player UI cues.',
      'Survive escalating difficulty curves driven by patterned risk-reward formations.',
    ],
    architectureHighlights: [
      {
        pattern: 'Rule-Based Spawner V2 + Object Pooling',
        detail:
          'Weighted ScriptableObject spawn patterns (`SpawnPatternSO`) with AnimationCurve difficulty scaling and dictionary-backed object pools for zero-GC runtime flow.',
      },
      {
        pattern: 'Interface-Driven Collectibles & Damage',
        detail:
          'Decoupled `ICollectible`, `ICollectibleReceiver`, and `IDamagable` contracts keep powerups, coins, and hazards completely modular.',
      },
      {
        pattern: 'Diegetic Player Telemetry',
        detail:
          'Health states, shield guards, and invulnerability windows communicate directly on the avatar via `DiegeticUI` rather than cluttering the viewport.',
      },
    ],
    techTags: ['Unity 2D', 'New Input System', 'Object Pooling', 'ScriptableObjects', 'Rule-Based Spawner'],
    storeLinks: [
      {
        platform: 'google-play',
        label: 'Google Play (Link Coming Soon)',
        url: '#store-unparallel-placeholder',
        isPlaceholder: true,
      },
      {
        platform: 'press-kit',
        label: 'Media Kit (Placeholder)',
        url: '#press-unparallel-placeholder',
        isPlaceholder: true,
      },
    ],
    mediaSlots: [
      {
        id: 'unparallel-hero',
        label: 'Gameplay Capture Slot · 16:9',
        aspectRatio: '16:9',
        caption: 'Drop in a high-speed run screenshot or trailer frame of Unparallel 2D.',
        visualPreset: 'unparallel',
      },
      {
        id: 'unparallel-powerups',
        label: 'Powerups & Diegetic UI Slot · 16:9',
        aspectRatio: '16:9',
        caption: 'Showcase Shield Guard, Coin Magnet, and obstacle clusters.',
        visualPreset: 'unparallel',
      },
    ],
  },
  {
    slug: 'gravity-board-2d',
    title: 'Gravity Board 2D',
    subtitle: 'Deterministic Gravity-Shift Grid Puzzler',
    status: 'released',
    year: '2026',
    genre: 'Puzzle · Spatial Logic',
    platforms: ['Android', 'Google Play Games'],
    engine: 'Unity 2D · C#',
    featured: true,
    shortPitch:
      'Manipulate gravity across dynamic boards, slide blocks into place, unlock keyed doors, and solve handcrafted + weekly puzzle drops.',
    overview:
      'Gravity Board 2D is a minimalist spatial logic puzzler where every move cascades through the entire board. Built around a deterministic simulation engine, it pairs crisp board transitions with multiple modes, weekly puzzle rotations, Google Play Games integration, and an on-device BFS solver that powers optimal multi-step hints.',
    coreLoop: [
      'Shift gravity and navigate dynamically sized boards (6×6 and beyond) toward the destination.',
      'Coordinate sliding blocks, collect keys, and trigger queued door unlocks.',
      'Tackle curated level sets, multiple game modes, and recurring Weekly Puzzles.',
      'Use guaranteed-optimal hints computed live by the embedded state-space solver.',
    ],
    architectureHighlights: [
      {
        pattern: 'Embedded BFS State-Space Solver',
        detail:
          '`BoardSolver` runs breadth-first search with parent-pointer tracking and serialized `BoardState` hashing to guarantee solvability and compute multi-step hint paths.',
      },
      {
        pattern: 'Pure Simulation / View Separation',
        detail:
          '`BoardGameEngine` and `BoardGrid` execute pure deterministic state transitions independent of Unity visuals, enabling both live home-screen simulations and instant solver evaluation.',
      },
      {
        pattern: 'Pluggable Persistence & Services',
        detail:
          'Clean abstractions like `IHintStore` (`SaveDataHintStore` / `PlayerPrefsHintStore`), `TransitionManager`, Google Play Games, and IAP/Weekly Puzzle managers.',
      },
    ],
    techTags: ['Unity 2D', 'BFS Solver', 'State Serialization', 'Google Play Games', 'Weekly Puzzles'],
    storeLinks: [
      {
        platform: 'google-play',
        label: 'Google Play (Link Coming Soon)',
        url: '#store-gravityboard-placeholder',
        isPlaceholder: true,
      },
      {
        platform: 'press-kit',
        label: 'Media Kit (Placeholder)',
        url: '#press-gravityboard-placeholder',
        isPlaceholder: true,
      },
    ],
    mediaSlots: [
      {
        id: 'gravity-hero',
        label: 'Board Puzzle Capture Slot · 16:9',
        aspectRatio: '16:9',
        caption: 'Drop in a crisp board screenshot showing blocks, keys, and doors.',
        visualPreset: 'gravity-board',
      },
      {
        id: 'gravity-modes',
        label: 'Level Carousel & Weekly Mode Slot · 16:9',
        aspectRatio: '16:9',
        caption: 'Showcase the mode carousel, hint path preview, and weekly puzzles.',
        visualPreset: 'gravity-board',
      },
    ],
  },
  {
    slug: 'project-dd',
    title: 'Project DD',
    subtitle: 'Minimalist 2D Metroidvania (Working Title)',
    status: 'in-development',
    year: '2026',
    genre: 'Metroidvania · Precision Action-Platformer',
    platforms: ['PC (Target)'],
    engine: 'Unity 6 · URP 2D · C#',
    featured: true,
    shortPitch:
      'High-contrast geometric combat and fluid parkour—blending Hollow Knight’s crest builds, Celeste’s room pacing, and boomerang pogo mastery.',
    overview:
      'Currently in active production, Project DD is our most ambitious systems-driven title yet. Designed with bold minimalist geometry inspired by Thomas Was Alone, N++, and Just Shapes & Beats, it pairs razor-tight movement (wall-cling, omni-dash, pogo-strikes, boomerang throws) with a modular Notch/Crest build system and instant room resets.',
    coreLoop: [
      'Chain wall-clings, omni-directional dashes, aerial jumps, and downward pogo-strikes to stay airborne.',
      'Wield a returnable Boomerang weapon alongside hit-stop, hit-flash, and squash-and-stretch feedback.',
      'Customize builds via a Notch-capped Crest system combining passive stat buffs and event-driven active modifiers.',
      'Conquer 4–6 room chapter gauntlets stitched with smooth Cinemachine room confiners.',
    ],
    architectureHighlights: [
      {
        pattern: 'Hierarchical State Machines & Event Bus',
        detail:
          'Dedicated `PlayerStateMachine`, `PlayerEnvironmentScanner`, `PlayerInputReader`, and `PlayerEvents` decouple physics, input buffering, and combat feedback.',
      },
      {
        pattern: 'ScriptableObject Flyweight Systems',
        detail:
          'Data-driven `EnemyDataSO`, `BoomerangDataSO`, and `CollectibleEffectSO` assets let new abilities and enemy variants scale without duplicating scripts.',
      },
      {
        pattern: '<1ms Room Reset via IResettable',
        detail:
          'Discrete chapter rooms cache `IResettable[]` entities and swap `CinemachineConfiner2D` bounds for zero-reload death recovery.',
      },
    ],
    techTags: ['Unity 6', 'Cinemachine', 'State Machine', 'ScriptableObject Flyweight', 'URP 2D Bloom'],
    storeLinks: [
      {
        platform: 'steam',
        label: 'Devlog & Wishlist (Coming Later)',
        url: '#devlog-dd-placeholder',
        isPlaceholder: true,
      },
    ],
    mediaSlots: [
      {
        id: 'dd-combat',
        label: 'Combat & Movement Prototype Slot · 16:9',
        aspectRatio: '16:9',
        caption: 'Placeholder for boomerang combat, hit-stop, and geometric enemy showcases.',
        visualPreset: 'dd-metroidvania',
      },
    ],
  },
  {
    slug: 'kenney-jam-2025',
    title: 'Kenney Jam 2025 Entry',
    subtitle: 'Custom-Gravity Puzzle Platformer',
    status: 'prototype',
    year: '2025',
    genre: 'Game Jam · Puzzle Platformer',
    platforms: ['PC · Web'],
    engine: 'Unity 2D · C#',
    featured: false,
    shortPitch:
      'A tight game-jam puzzle platformer built around custom gravity physics, weighted crates, water pools, springs, and key-locked switches.',
    overview:
      'Forged under game-jam time pressure for Kenney Jam 2025, this 2D puzzle platformer explores tactile environmental interactions—combining custom gravity vectors with heavy boxes, pressure buttons, ladders, checkpoints, and water tilemaps.',
    coreLoop: [
      'Navigate hazard rooms with custom gravity physics and spring pads.',
      'Push heavy crates onto switches and collect keys to unlock exit doors.',
      'Use water pools and ladders to solve multi-step vertical rooms.',
    ],
    architectureHighlights: [
      {
        pattern: 'Rapid Jam Bootstrapper',
        detail:
          'Clean `Helper_GameManagerBootstrapper` and `LevelManager` setup enabling fast iteration across scenes without singleton race conditions.',
      },
    ],
    techTags: ['Kenney Jam 2025', 'Custom Gravity', 'Puzzle Platformer', 'Unity 2D'],
    storeLinks: [
      {
        platform: 'itch-io',
        label: 'Jam Archive (Placeholder)',
        url: '#jam-kenney-placeholder',
        isPlaceholder: true,
      },
    ],
    mediaSlots: [
      {
        id: 'kenney-slot',
        label: 'Jam Screenshot Slot · 16:9',
        aspectRatio: '16:9',
        caption: 'Placeholder for Kenney Jam 2025 level capture.',
        visualPreset: 'lab',
      },
    ],
  },
  {
    slug: 'go-2d-and-block-puzzle',
    title: 'Go 2D & Block Puzzle Lab',
    subtitle: 'Board & Shape-Placement R&D Prototypes',
    status: 'prototype',
    year: '2024–2026',
    genre: 'R&D · Strategy & Grid Systems',
    platforms: ['Prototype'],
    engine: 'Unity 2D · C#',
    featured: false,
    shortPitch:
      'Grid placement, custom Inspector shape drawers, and tactical board rules that directly inspired Gravity Board 2D.',
    overview:
      'Before shipping Gravity Board 2D, Frozen Gamepad Studios iterated through focused grid and board-game prototypes—building ScriptableObject shape libraries (`ShapeSO`, `AllShapesSO`), custom Unity Editor drawers (`ShapeDataDrawer`), and tactical board tiles (`RobberyTile`, `StartTile`, `PlayerDashboard`).',
    coreLoop: [
      'Author multi-cell shapes directly in Unity Editor via custom grid property drawers.',
      'Validate dynamic board placements and turn-based tile triggers.',
    ],
    architectureHighlights: [
      {
        pattern: 'Custom Unity Editor Tooling',
        detail:
          'Built dedicated visual drawers (`ShapeDataDrawer`) to eliminate error-prone manual matrix entry during puzzle authoring.',
      },
    ],
    techTags: ['Board Systems', 'Editor Tooling', 'ScriptableObjects', 'R&D'],
    storeLinks: [],
    mediaSlots: [
      {
        id: 'lab-board',
        label: 'Prototype Capture Slot · 16:9',
        aspectRatio: '16:9',
        caption: 'Placeholder for board placement prototype visuals.',
        visualPreset: 'lab',
      },
    ],
  },
  {
    slug: 'gravity-gun-3d',
    title: 'Gravity Gun 3D',
    subtitle: '3D Physics Manipulation Sandbox',
    status: 'prototype',
    year: '2025',
    genre: 'R&D · 3D Physics',
    platforms: ['Prototype'],
    engine: 'Unity 3D · C#',
    featured: false,
    shortPitch:
      'First-person 3D physics grab, hold, and launch mechanics exploring tactile object manipulation with Unity’s New Input System.',
    overview:
      'A focused 3D technical study outside our core 2D catalog, testing responsive raycast pickup, spring-damped object holding, and clean input action wrappers (`PlayerInputActions`, `GameInput`).',
    coreLoop: [
      'Capture, suspend, and launch rigidbody props through 3D space with responsive input bindings.',
    ],
    architectureHighlights: [
      {
        pattern: 'Input Wrapper Abstraction',
        detail:
          'Isolated Unity’s generated `PlayerInputActions` behind a clean `GameInput` facade so gameplay code stays agnostic of input device details.',
      },
    ],
    techTags: ['Unity 3D', 'Physics Sandbox', 'Input System', 'R&D'],
    storeLinks: [],
    mediaSlots: [
      {
        id: 'lab-3d',
        label: '3D Sandbox Slot · 16:9',
        aspectRatio: '16:9',
        caption: 'Placeholder for Gravity Gun 3D test scene capture.',
        visualPreset: 'lab',
      },
    ],
  },
] as const;
