export type GameStatus = 'released' | 'in-development' | 'prototype';

export type GameFilter = 'all' | GameStatus;

export type StorePlatform =
  | 'google-play'
  | 'app-store'
  | 'itch-io'
  | 'steam'
  | 'web-demo'
  | 'press-kit';

export interface StoreLink {
  readonly platform: StorePlatform;
  readonly label: string;
  readonly url: string;
  readonly isPlaceholder: boolean;
}

export interface MediaPlaceholder {
  readonly id: string;
  readonly label: string;
  readonly aspectRatio: '16:9' | '9:16' | '1:1';
  readonly caption: string;
  readonly visualPreset: 'unparallel' | 'gravity-board' | 'dd-metroidvania' | 'lab';
}

export interface ArchitectureNote {
  readonly pattern: string;
  readonly detail: string;
}

export interface GameProject {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly status: GameStatus;
  readonly year: string;
  readonly genre: string;
  readonly platforms: readonly string[];
  readonly engine: string;
  readonly featured: boolean;
  readonly shortPitch: string;
  readonly overview: string;
  readonly coreLoop: readonly string[];
  readonly architectureHighlights: readonly ArchitectureNote[];
  readonly techTags: readonly string[];
  readonly storeLinks: readonly StoreLink[];
  readonly mediaSlots: readonly MediaPlaceholder[];
}

export interface EngineeringPillar {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly summary: string;
  readonly patterns: readonly string[];
}

export interface TimelineMilestone {
  readonly id: string;
  readonly period: string;
  readonly phase: string;
  readonly title: string;
  readonly description: string;
  readonly projects: readonly string[];
}

export interface SocialLink {
  readonly id: string;
  readonly label: string;
  readonly handle: string;
  readonly url: string;
  readonly isPlaceholder: boolean;
}

export interface StudioProfile {
  readonly name: string;
  readonly shortName: string;
  readonly tagline: string;
  readonly subTagline: string;
  readonly foundedYear: number;
  readonly locationPlaceholder: string;
  readonly emailPlaceholder: string;
  readonly pressEmailPlaceholder: string;
  readonly repoUrl: string;
  readonly aboutParagraphs: readonly string[];
  readonly socials: readonly SocialLink[];
}
