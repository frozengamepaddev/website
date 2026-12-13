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
  { id: 'all', label: 'All Works' },
  { id: 'released', label: 'Released' },
  { id: 'in-development', label: 'In Dev' },
  { id: 'prototype', label: 'Lab & Jams' },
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
      eyebrow="Catalog // Shipped & Active"
      title="Games & Prototypes"
      subtitle="Two shipped mobile titles—Unparallel 2D and Gravity Board 2D—alongside our flagship Unity 6 Metroidvania and the R&D lab builds that shaped our engineering craft."
      action={
        <div
          role="tablist"
          aria-label="Filter games by release status"
          className="inline-flex flex-wrap gap-1 rounded-xl border border-[#7CC4FA]/20 bg-[#07092B] p-1"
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
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#E4F1FF] text-[#04041F] font-semibold'
                    : 'text-[#9BB8DB] hover:text-[#E4F1FF]'
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`rounded px-1.5 py-0.2 text-[10px] ${
                    isSelected
                      ? 'bg-[#04041F]/15 text-[#04041F]'
                      : 'bg-[#7CC4FA]/10 text-[#7CC4FA]'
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
