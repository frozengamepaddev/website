import { CheckCircle2, Cpu, ExternalLink, Layers } from 'lucide-react';
import type { GameProject } from '@/domain/studio/types';
import { getStatusLabel } from '@/domain/studio/catalog';
import { Badge } from '@/design-system/Badge';
import { Button } from '@/design-system/Button';
import { Modal } from '@/design-system/Modal';
import { GameVisualPlaceholder } from './GameVisualPlaceholder';

interface GameDossierModalProps {
  readonly game: GameProject | null;
  readonly onClose: () => void;
}

export function GameDossierModal({ game, onClose }: GameDossierModalProps) {
  if (!game) return null;

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={game.title}
      subtitle={`${game.subtitle} · ${game.genre}`}
    >
      <div className="space-y-7">
        {/* Status & Metadata Bar */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge tone={game.status} withDot>
            {getStatusLabel(game.status)}
          </Badge>
          <Badge tone="neutral">{game.engine}</Badge>
          {game.platforms.map((platform) => (
            <Badge key={platform} tone="neutral">
              {platform}
            </Badge>
          ))}
        </div>

        {/* Media Placeholder Gallery */}
        <div
          className={`grid gap-4 ${
            game.mediaSlots.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {game.mediaSlots.map((slot) => (
            <figure
              key={slot.id}
              className="overflow-hidden rounded-xl border border-[#7CC4FA]/20 bg-[#050624]"
            >
              <GameVisualPlaceholder
                preset={slot.visualPreset}
                label={slot.label}
                compact
              />
              <figcaption className="px-3.5 py-2.5 text-xs text-[#9BB8DB]">
                {slot.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Overview */}
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#7CC4FA]">
            Overview
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#C9E8FF]">
            {game.overview}
          </p>
        </div>

        {/* Core Gameplay Loop */}
        <div>
          <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#7CC4FA]">
            <Layers className="h-3.5 w-3.5" />
            Core Gameplay Loop
          </h4>
          <ul className="mt-3 space-y-2">
            {game.coreLoop.map((step) => (
              <li
                key={step}
                className="flex items-start gap-2.5 text-sm text-[#9BB8DB]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Engineering & LLD Architecture */}
        <div>
          <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#7CC4FA]">
            <Cpu className="h-3.5 w-3.5" />
            Under the Hood — Architecture &amp; LLD
          </h4>
          <div className="mt-3 space-y-3">
            {game.architectureHighlights.map((note) => (
              <div
                key={note.pattern}
                className="rounded-xl border border-[#7CC4FA]/18 bg-[#050625] p-4"
              >
                <p className="font-mono text-xs font-semibold text-[#E4F1FF]">
                  {note.pattern}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9BB8DB]">
                  {note.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Store / External Links */}
        {game.storeLinks.length > 0 ? (
          <div className="rounded-xl border border-[#7CC4FA]/20 bg-[#0A0E35] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7CC4FA]">
                Distribution &amp; Links
              </p>
              {game.storeLinks.some((link) => link.isPlaceholder) ? (
                <Badge tone="placeholder">Store URLs Pending</Badge>
              ) : null}
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {game.storeLinks.map((link) =>
                link.isPlaceholder ? (
                  <Button
                    key={link.label}
                    variant="secondary"
                    size="sm"
                    disabled
                    title="Placeholder link — swap URL in src/data/gamesRepository.ts"
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                ) : (
                  <Button
                    key={link.label}
                    variant="primary"
                    size="sm"
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                ),
              )}
            </div>
          </div>
        ) : null}
      </div>
    </Modal>
  );
}
