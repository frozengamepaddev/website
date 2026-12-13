import type { HTMLAttributes } from 'react';

interface FreezeLineProps extends HTMLAttributes<HTMLDivElement> {
  readonly label?: string;
}

/**
 * Signature horizon motif inspired directly by LogoMain.png:
 * a crisp ice-white freeze-line anchored by circular terminal nodes.
 */
export function FreezeLine({ label, className = '', ...rest }: FreezeLineProps) {
  return (
    <div
      className={`flex items-center gap-3 select-none ${className}`}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-[#E4F1FF] fg-freeze-glow" />
      <span className="h-px flex-1 bg-gradient-to-r from-[#E4F1FF]/80 via-[#7CC4FA]/45 to-transparent" />
      {label ? (
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC4FA]">
          {label}
        </span>
      ) : null}
      <span className="h-px flex-1 bg-gradient-to-l from-[#E4F1FF]/80 via-[#7CC4FA]/45 to-transparent" />
      <span className="h-2 w-2 shrink-0 rounded-full bg-[#E4F1FF] fg-freeze-glow" />
    </div>
  );
}
