import type { MediaPlaceholder } from '@/domain/studio/types';

interface GameVisualPlaceholderProps {
  readonly preset: MediaPlaceholder['visualPreset'];
  readonly label?: string;
  readonly compact?: boolean;
}

/**
 * Editorial light-mode geometric cover illustrations tailored to each game.
 * Swap with real gameplay screenshots in `public/media/` when ready.
 */
export function GameVisualPlaceholder({
  preset,
  label,
  compact = false,
}: GameVisualPlaceholderProps) {
  return (
    <div
      className={`relative w-full overflow-hidden border-b border-[#E4E9F2] ${
        compact ? 'aspect-[16/9]' : 'aspect-[16/10]'
      }`}
    >
      {preset === 'unparallel' ? <UnparallelArtwork /> : null}
      {preset === 'gravity-board' ? <GravityBoardArtwork /> : null}
      {preset === 'dd-metroidvania' ? <DDArtwork /> : null}
      {preset === 'lab' ? <LabArtwork /> : null}

      {label ? (
        <div className="absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#4A5578] shadow-sm ring-1 ring-[#E4E9F2] backdrop-blur-sm">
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
      aria-label="Unparallel 2D illustration"
    >
      <defs>
        <linearGradient id="up-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#up-sky)" />
      {/* Soft wind streams */}
      <line x1="28" y1="56" x2="372" y2="56" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="8 10" />
      <line x1="28" y1="170" x2="372" y2="170" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="8 10" />
      {/* Flight arc */}
      <path
        d="M 28 152 C 92 152, 110 74, 178 88 C 236 100, 254 152, 312 104"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Player glider + shield aura */}
      <circle cx="312" cy="104" r="20" fill="#FFFFFF" fillOpacity="0.65" stroke="#0D9488" strokeWidth="1.75" strokeDasharray="4 3" />
      <polygon points="324,104 304,94 308,104 304,114" fill="#0B0E2C" />
      {/* Hazards */}
      <g transform="translate(174 150)" stroke="#E11D48" strokeOpacity="0.8" fill="none">
        <circle r="13" strokeWidth="2" fill="#FFF1F2" />
        <line x1="-19" y1="0" x2="19" y2="0" strokeWidth="2" />
        <line x1="0" y1="-19" x2="0" y2="19" strokeWidth="2" />
      </g>
      <g transform="translate(248 64)" stroke="#475569" strokeOpacity="0.7" fill="none">
        <circle r="10" strokeWidth="1.75" fill="#F8FAFC" />
        <line x1="-14" y1="-14" x2="14" y2="14" strokeWidth="1.75" />
        <line x1="14" y1="-14" x2="-14" y2="14" strokeWidth="1.75" />
      </g>
      {/* Coins */}
      <circle cx="110" cy="108" r="4.5" fill="#F59E0B" />
      <circle cx="132" cy="92" r="4.5" fill="#F59E0B" />
      <circle cx="154" cy="86" r="4.5" fill="#F59E0B" />
    </svg>
  );
}

function GravityBoardArtwork() {
  return (
    <svg
      viewBox="0 0 400 225"
      className="h-full w-full"
      role="img"
      aria-label="Gravity Board 2D puzzle illustration"
    >
      <defs>
        <linearGradient id="gb-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#gb-bg)" />
      {/* 5x5 Puzzle Grid */}
      <g transform="translate(122 34)">
        <rect
          x="0"
          y="0"
          width="156"
          height="156"
          rx="12"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        {[1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line x1={i * 31.2} y1="0" x2={i * 31.2} y2="156" stroke="#E2E8F0" />
            <line x1="0" y1={i * 31.2} x2="156" y2={i * 31.2} stroke="#E2E8F0" />
          </g>
        ))}
        {/* Sliding blocks */}
        <rect x="34" y="34" width="25" height="25" rx="5" fill="#94A3B8" />
        <rect x="96" y="65" width="25" height="25" rx="5" fill="#94A3B8" />
        <rect x="65" y="127" width="25" height="25" rx="5" fill="#94A3B8" />
        {/* Solution hint path */}
        <path
          d="M 16 46 L 16 140 L 140 140 L 140 16"
          fill="none"
          stroke="#0D9488"
          strokeWidth="2.25"
          strokeDasharray="4 4"
        />
        {/* Player piece */}
        <rect x="4" y="34" width="23" height="23" rx="6" fill="#0B0E2C" />
        {/* Key */}
        <circle cx="16" cy="140" r="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        {/* Goal */}
        <rect
          x="128"
          y="4"
          width="24"
          height="24"
          rx="6"
          fill="#CCFBF1"
          stroke="#0D9488"
          strokeWidth="2"
        />
      </g>
      {/* Gravity shift arrow */}
      <g transform="translate(320 112)" stroke="#0B0E2C" strokeOpacity="0.65" fill="none">
        <line x1="0" y1="-24" x2="0" y2="24" strokeWidth="2" strokeLinecap="round" />
        <polyline points="-7,17 0,24 7,17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
      aria-label="Project DD geometric platformer illustration"
    >
      <defs>
        <linearGradient id="dd-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="100%" stopColor="#EDE9FE" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#dd-bg)" />
      {/* Minimalist geometry platforms */}
      <rect x="24" y="172" width="352" height="10" rx="3" fill="#CBD5E1" />
      <rect x="24" y="42" width="12" height="130" rx="3" fill="#CBD5E1" />
      <rect x="190" y="122" width="94" height="9" rx="3" fill="#94A3B8" />
      {/* Hero silhouette */}
      <rect x="64" y="138" width="18" height="34" rx="4" fill="#0B0E2C" />
      {/* Boomerang arc */}
      <path
        d="M 88 148 Q 186 72 288 112 Q 192 146 92 156"
        fill="none"
        stroke="#4F46E5"
        strokeWidth="2.25"
        strokeDasharray="5 4"
      />
      <polygon points="288,105 298,112 288,119 283,112" fill="#4F46E5" />
      {/* Geometric enemies */}
      <polygon points="236,122 248,98 260,122" fill="#E11D48" />
      <polygon points="326,144 338,156 326,168 314,156" fill="#D97706" />
    </svg>
  );
}

function LabArtwork() {
  return (
    <svg
      viewBox="0 0 400 225"
      className="h-full w-full"
      role="img"
      aria-label="Prototype illustration"
    >
      <rect width="400" height="225" fill="#F1F5F9" />
      <g stroke="#CBD5E1" fill="none">
        <rect x="64" y="42" width="272" height="141" rx="10" />
        <line x1="64" y1="112" x2="336" y2="112" />
        <line x1="200" y1="42" x2="200" y2="183" />
      </g>
      <circle cx="200" cy="112" r="34" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
      <rect x="184" y="96" width="32" height="32" rx="6" fill="#0B0E2C" />
    </svg>
  );
}
