import type { MediaPlaceholder } from '@/domain/studio/types';

interface GameVisualPlaceholderProps {
  readonly preset: MediaPlaceholder['visualPreset'];
  readonly label?: string;
  readonly compact?: boolean;
}

/**
 * Procedural geometric SVG artwork tailored to each title's actual mechanics.
 * Replace with an <img> once gameplay screenshots or key art are ready.
 */
export function GameVisualPlaceholder({
  preset,
  label,
  compact = false,
}: GameVisualPlaceholderProps) {
  return (
    <div
      className={`relative w-full overflow-hidden border-b border-[#7CC4FA]/15 bg-[#050626] ${
        compact ? 'aspect-[16/9]' : 'aspect-[16/10]'
      }`}
    >
      {preset === 'unparallel' ? <UnparallelArtwork /> : null}
      {preset === 'gravity-board' ? <GravityBoardArtwork /> : null}
      {preset === 'dd-metroidvania' ? <DDArtwork /> : null}
      {preset === 'lab' ? <LabArtwork /> : null}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B2E] via-transparent to-transparent" />

      {label ? (
        <div className="absolute right-3 bottom-3 rounded-md border border-[#7CC4FA]/25 bg-[#04041F]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9BB8DB] backdrop-blur-md">
          {label}
        </div>
      ) : null}
    </div>
  );
}

function UnparallelArtwork() {
  return (
    <svg
      viewBox="0 0 400 225"
      className="h-full w-full"
      role="img"
      aria-label="Unparallel 2D flight trajectory and obstacle preview"
    >
      <defs>
        <linearGradient id="up-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#070A32" />
          <stop offset="100%" stopColor="#04041F" />
        </linearGradient>
        <linearGradient id="up-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7CC4FA" stopOpacity="0" />
          <stop offset="100%" stopColor="#E4F1FF" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#up-bg)" />
      {/* Wind bands */}
      <line x1="20" y1="54" x2="380" y2="54" stroke="#7CC4FA" strokeOpacity="0.12" strokeDasharray="6 8" />
      <line x1="20" y1="168" x2="380" y2="168" stroke="#7CC4FA" strokeOpacity="0.12" strokeDasharray="6 8" />
      {/* Sine flight path */}
      <path
        d="M 24 148 C 88 148, 108 72, 174 86 C 232 98, 250 156, 314 106"
        fill="none"
        stroke="url(#up-trail)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Player glider + diegetic shield ring */}
      <circle cx="314" cy="106" r="18" fill="none" stroke="#5EEAD4" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 3" />
      <polygon points="326,106 306,96 310,106 306,116" fill="#E4F1FF" />
      {/* Rotating blade hazards */}
      <g transform="translate(174 150)" stroke="#7CC4FA" strokeOpacity="0.65" fill="none">
        <circle r="14" strokeWidth="1.5" />
        <line x1="-20" y1="0" x2="20" y2="0" strokeWidth="1.5" />
        <line x1="0" y1="-20" x2="0" y2="20" strokeWidth="1.5" />
      </g>
      <g transform="translate(248 62)" stroke="#7CC4FA" strokeOpacity="0.55" fill="none">
        <circle r="11" strokeWidth="1.5" />
        <line x1="-15" y1="-15" x2="15" y2="15" strokeWidth="1.5" />
        <line x1="15" y1="-15" x2="-15" y2="15" strokeWidth="1.5" />
      </g>
      {/* Collectible coin arc */}
      <circle cx="110" cy="108" r="3.5" fill="#5EEAD4" fillOpacity="0.85" />
      <circle cx="132" cy="92" r="3.5" fill="#5EEAD4" fillOpacity="0.85" />
      <circle cx="154" cy="86" r="3.5" fill="#5EEAD4" fillOpacity="0.85" />
    </svg>
  );
}

function GravityBoardArtwork() {
  return (
    <svg
      viewBox="0 0 400 225"
      className="h-full w-full"
      role="img"
      aria-label="Gravity Board 2D grid puzzle preview"
    >
      <rect width="400" height="225" fill="#06082A" />
      {/* 5x5 Puzzle Board */}
      <g transform="translate(122 34)">
        <rect
          x="0"
          y="0"
          width="156"
          height="156"
          rx="10"
          fill="#090D3A"
          stroke="#7CC4FA"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        {[1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line x1={i * 31.2} y1="0" x2={i * 31.2} y2="156" stroke="#7CC4FA" strokeOpacity="0.14" />
            <line x1="0" y1={i * 31.2} x2="156" y2={i * 31.2} stroke="#7CC4FA" strokeOpacity="0.14" />
          </g>
        ))}
        {/* Walls / Blocks */}
        <rect x="34" y="34" width="25" height="25" rx="4" fill="#38557A" />
        <rect x="96" y="65" width="25" height="25" rx="4" fill="#38557A" />
        <rect x="65" y="127" width="25" height="25" rx="4" fill="#38557A" />
        {/* BFS Hint Path */}
        <path
          d="M 16 46 L 16 140 L 140 140 L 140 16"
          fill="none"
          stroke="#5EEAD4"
          strokeWidth="2"
          strokeDasharray="4 4"
          strokeOpacity="0.75"
        />
        {/* Player Token */}
        <rect x="4" y="34" width="23" height="23" rx="5" fill="#E4F1FF" />
        {/* Key */}
        <circle cx="16" cy="140" r="6" fill="none" stroke="#FCD34D" strokeWidth="2" />
        {/* Destination */}
        <rect
          x="128"
          y="4"
          width="24"
          height="24"
          rx="5"
          fill="none"
          stroke="#5EEAD4"
          strokeWidth="2"
        />
      </g>
      {/* Gravity Vector Indicator */}
      <g transform="translate(318 112)" stroke="#7CC4FA" strokeOpacity="0.75" fill="none">
        <line x1="0" y1="-26" x2="0" y2="26" strokeWidth="2" />
        <polyline points="-8,18 0,26 8,18" strokeWidth="2" />
      </g>
    </svg>
  );
}

function DDArtwork() {
  return (
    <svg
      viewBox="0 0 400 225"
      className="h-full w-full"
      role="img"
      aria-label="Project DD geometric Metroidvania preview"
    >
      <rect width="400" height="225" fill="#050624" />
      {/* Minimalist Room Platforms */}
      <rect x="24" y="172" width="352" height="10" rx="2" fill="#1E2C5E" />
      <rect x="24" y="42" width="12" height="130" rx="2" fill="#1E2C5E" />
      <rect x="190" y="122" width="94" height="8" rx="2" fill="#2A3E7C" />
      {/* Geometric Player */}
      <rect x="64" y="138" width="18" height="34" rx="3" fill="#E4F1FF" />
      {/* Boomerang Arc */}
      <path
        d="M 88 148 Q 186 72 288 112 Q 192 146 92 156"
        fill="none"
        stroke="#7CC4FA"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <polygon points="288,105 298,112 288,119 283,112" fill="#7CC4FA" />
      {/* Geometric Enemy Archetypes (Red Triangle + Amber Diamond) */}
      <polygon points="236,122 248,98 260,122" fill="#F87171" fillOpacity="0.9" />
      <polygon points="326,144 338,156 326,168 314,156" fill="#FBBF24" fillOpacity="0.85" />
    </svg>
  );
}

function LabArtwork() {
  return (
    <svg
      viewBox="0 0 400 225"
      className="h-full w-full"
      role="img"
      aria-label="Frozen Gamepad R&D prototype blueprint"
    >
      <rect width="400" height="225" fill="#050726" />
      <g stroke="#7CC4FA" strokeOpacity="0.16" fill="none">
        <rect x="56" y="38" width="288" height="149" rx="8" />
        <line x1="56" y1="112" x2="344" y2="112" />
        <line x1="200" y1="38" x2="200" y2="187" />
      </g>
      <circle cx="200" cy="112" r="36" fill="none" stroke="#A5B4FC" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 4" />
      <rect x="184" y="96" width="32" height="32" rx="4" fill="none" stroke="#E4F1FF" strokeWidth="2" />
    </svg>
  );
}
