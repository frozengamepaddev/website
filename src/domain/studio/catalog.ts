import type { GameFilter, GameProject, GameStatus } from './types';

const STATUS_PRIORITY: Record<GameStatus, number> = {
  released: 0,
  'in-development': 1,
  prototype: 2,
};

const STATUS_LABELS: Record<GameStatus, string> = {
  released: 'Released',
  'in-development': 'In Development',
  prototype: 'Lab & Jam',
};

export function getStatusLabel(status: GameStatus): string {
  return STATUS_LABELS[status];
}

export function sortGamesByPriority(games: readonly GameProject[]): readonly GameProject[] {
  return [...games].sort((a, b) => {
    const statusDiff = STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status];
    if (statusDiff !== 0) return statusDiff;
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.year.localeCompare(a.year);
  });
}

export function filterGames(
  games: readonly GameProject[],
  filter: GameFilter,
): readonly GameProject[] {
  const sorted = sortGamesByPriority(games);
  if (filter === 'all') return sorted;
  return sorted.filter((game) => game.status === filter);
}

export function getReleasedGames(games: readonly GameProject[]): readonly GameProject[] {
  return filterGames(games, 'released');
}

export function getGameBySlug(
  games: readonly GameProject[],
  slug: string,
): GameProject | undefined {
  return games.find((game) => game.slug === slug);
}

export interface CatalogCounts {
  readonly all: number;
  readonly released: number;
  readonly 'in-development': number;
  readonly prototype: number;
}

export function countGamesByStatus(games: readonly GameProject[]): CatalogCounts {
  let released = 0;
  let inDevelopment = 0;
  let prototype = 0;

  for (const game of games) {
    if (game.status === 'released') released += 1;
    else if (game.status === 'in-development') inDevelopment += 1;
    else prototype += 1;
  }

  return {
    all: games.length,
    released,
    'in-development': inDevelopment,
    prototype,
  };
}
