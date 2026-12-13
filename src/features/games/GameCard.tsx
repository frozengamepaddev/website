import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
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
        className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7CC4FA] cursor-pointer"
        aria-label={`Inspect ${game.title} details and architecture`}
      >
        <GameVisualPlaceholder
          preset={primaryPreset}
          label={game.status === 'released' ? 'Screenshot Slot' : 'Prototype Slot'}
        />
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge tone={game.status} withDot>
            {getStatusLabel(game.status)}
          </Badge>
          <span className="font-mono text-xs text-[#5D7AA3]">
            {game.year} · {game.engine}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-[#E4F1FF]">{game.title}</h3>
        <p className="mt-1 font-mono text-xs text-[#7CC4FA]">{game.subtitle}</p>

        <p className="mt-3 text-sm leading-relaxed text-[#9BB8DB]">
          {game.shortPitch}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {game.techTags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#7CC4FA]/15 bg-[#060829] px-2 py-0.5 font-mono text-[11px] text-[#9BB8DB]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#7CC4FA]/12 pt-5 mt-6">
          <button
            type="button"
            onClick={() => onInspect(game)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E4F1FF] transition hover:text-[#7CC4FA] cursor-pointer"
          >
            <Code2 className="h-4 w-4 text-[#7CC4FA]" />
            Technical Dossier
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {game.storeLinks[0] ? (
            <button
              type="button"
              onClick={() => onInspect(game)}
              className="inline-flex items-center gap-1 rounded-md border border-[#7CC4FA]/25 bg-[#0D1238]/80 px-2.5 py-1 font-mono text-[11px] text-[#C9E8FF] transition hover:border-[#E4F1FF]/50 cursor-pointer"
            >
              <ExternalLink className="h-3 w-3" />
              {game.storeLinks[0].isPlaceholder ? 'Store Link Soon' : 'Play Now'}
            </button>
          ) : null}
        </div>
      </div>
    </Surface>
  );
}
