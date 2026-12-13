import type { HTMLAttributes, ReactNode } from 'react';

interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  readonly interactive?: boolean;
  readonly muted?: boolean;
  readonly children: ReactNode;
}

export function Surface({
  interactive = false,
  muted = false,
  className = '',
  children,
  ...rest
}: SurfaceProps) {
  const baseBg = muted ? 'bg-[#F3F6FB]' : 'bg-white';
  const interactiveClasses = interactive
    ? 'transition-all duration-200 hover:border-[#C2CDE2] hover:shadow-[0_12px_32px_-12px_rgba(11,14,44,0.12)]'
    : '';

  return (
    <div
      className={`rounded-2xl border border-[#E4E9F2] ${baseBg} shadow-[0_1px_2px_rgba(11,14,44,0.03)] ${interactiveClasses} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
