import { useMemo, useState } from 'react';
import type { GameFilter, GameProject } from '@/domain/studio/types';
import { countGamesByStatus, filterGames } from '@/domain/studio/catalog';
import { SectionShell } from '@/design-system/SectionShell';
import { GameCard } from './GameCard';
import { GameDossierModal } from './GameDossierModal';

interface GamesSectionProps {
  readonly games: readonly GameProject[];
}

const FILTER_OPTIONS: readonly { readonly id: GameFilter; readonly label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'released', label: 'Released' },
  { id: 'in-development', label: 'In Dev' },
  { id: 'prototype', label: 'Prototypes' },
];

export function GamesSection({ games }: GamesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<GameFilter>('all');
  const [selectedGame, setSelectedGame] = useState<GameProject | null>(null);

  const counts = useMemo(() => countGamesByStatus(games), [games]);
  const visibleGames = useMemo(
    () => filterGames(games, activeFilter),
    [games, activeFilter],
  );

  return (
    <SectionShell
      id="games"
      eyebrow="Games"
      title="Our Catalog"
      subtitle="Two released mobile titles—Unparallel 2D and Gravity Board 2D—alongside our upcoming Metroidvania and the jam experiments that shaped them."
      action={
        <div
          role="tablist"
          aria-label="Filter games by release status"
          className="inline-flex flex-wrap gap-1 rounded-full border border-[#E4E9F2] bg-white p-1 shadow-xs"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.id;
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(option.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B0E2C] text-white'
                    : 'text-[#4A5578] hover:text-[#0B0E2C]'
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`text-[11px] ${
                    isSelected ? 'text-white/75' : 'text-[#7682A4]'
                  }`}
                >
                  {counts[option.id]}
                </span>
              </button>
            );
          })}
        </div>
      }
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleGames.map((game) => (
          <GameCard key={game.slug} game={game} onInspect={setSelectedGame} />
        ))}
      </div>

      <GameDossierModal
        game={selectedGame}
        onClose={() => setSelectedGame(null)}
      />
    </SectionShell>
  );
}
