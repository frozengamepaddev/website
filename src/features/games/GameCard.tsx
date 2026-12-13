import { ArrowUpRight } from 'lucide-react';
import type { GameProject } from '@/domain/studio/types';
import { getStatusLabel } from '@/domain/studio/catalog';
import { Badge } from '@/design-system/Badge';
import { Surface } from '@/design-system/Surface';
import { GameVisualPlaceholder } from './GameVisualPlaceholder';

interface GameCardProps {
  readonly game: GameProject;
  readonly onInspect: (game: GameProject) => void;
}

export function GameCard({ game, onInspect }: GameCardProps) {
  const primaryPreset = game.mediaSlots[0]?.visualPreset ?? 'lab';

  return (
    <Surface interactive className="flex flex-col overflow-hidden">
      <button
        type="button"
        onClick={() => onInspect(game)}
        className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] cursor-pointer"
        aria-label={`View details for ${game.title}`}
      >
        <GameVisualPlaceholder
          preset={primaryPreset}
          label={game.status === 'released' ? 'Key Art Coming Soon' : 'Prototype Preview'}
        />
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge tone={game.status} withDot>
            {getStatusLabel(game.status)}
          </Badge>
          <span className="text-xs font-medium text-[#7682A4]">
            {game.year} · {game.platforms[0]}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-[#0B0E2C]">{game.title}</h3>
        <p className="mt-0.5 text-sm font-medium text-[#4A5578]">{game.subtitle}</p>

        <p className="mt-3 text-sm leading-relaxed text-[#4A5578]">
          {game.shortPitch}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-[#EEF2F8] pt-4 mt-6">
          <button
            type="button"
            onClick={() => onInspect(game)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0E2C] transition hover:text-[#1D4ED8] cursor-pointer"
          >
            View Details
            <ArrowUpRight className="h-4 w-4" />
          </button>

          {game.storeLinks[0] ? (
            <span className="text-xs font-medium text-[#7682A4]">
              {game.storeLinks[0].isPlaceholder ? 'Store link soon' : 'Available now'}
            </span>
          ) : null}
        </div>
      </div>
    </Surface>
  );
}
