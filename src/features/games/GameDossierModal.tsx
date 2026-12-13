import { CheckCircle2, ExternalLink } from 'lucide-react';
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
        {/* Status & Metadata */}
        <div className="flex flex-wrap items-center gap-2">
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

        {/* Media Gallery */}
        <div
          className={`grid gap-4 ${
            game.mediaSlots.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {game.mediaSlots.map((slot) => (
            <figure
              key={slot.id}
              className="overflow-hidden rounded-xl border border-[#E4E9F2] bg-[#FAFBFD]"
            >
              <GameVisualPlaceholder
                preset={slot.visualPreset}
                label="Screenshot Slot"
                compact
              />
              <figcaption className="px-3.5 py-2.5 text-xs text-[#4A5578]">
                {slot.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Overview */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#7682A4]">
            About the Game
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#0B0E2C]">
            {game.overview}
          </p>
        </div>

        {/* Gameplay */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#7682A4]">
            What You Do
          </h4>
          <ul className="mt-3 space-y-2">
            {game.coreLoop.map((step) => (
              <li
                key={step}
                className="flex items-start gap-2.5 text-sm text-[#4A5578]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Behind the Craft */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#7682A4]">
            Behind the Craft
          </h4>
          <div className="mt-3 space-y-3">
            {game.architectureHighlights.map((note) => (
              <div
                key={note.pattern}
                className="rounded-xl border border-[#E4E9F2] bg-[#F8FAFD] p-4"
              >
                <p className="text-sm font-semibold text-[#0B0E2C]">
                  {note.pattern}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#4A5578]">
                  {note.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Store Links */}
        {game.storeLinks.length > 0 ? (
          <div className="rounded-xl border border-[#E4E9F2] bg-[#F3F6FB] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5578]">
                Play &amp; Links
              </p>
              {game.storeLinks.some((link) => link.isPlaceholder) ? (
                <span className="text-xs text-[#7682A4]">Links arriving soon</span>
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
