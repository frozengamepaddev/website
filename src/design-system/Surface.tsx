import type { HTMLAttributes, ReactNode } from 'react';

interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  readonly interactive?: boolean;
  readonly children: ReactNode;
}

export function Surface({
  interactive = false,
  className = '',
  children,
  ...rest
}: SurfaceProps) {
  const interactiveClasses = interactive
    ? 'transition-all duration-300 hover:border-[#7CC4FA]/45 hover:bg-[#101744]/80 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-16px_rgba(4,4,31,0.9),0_0_24px_-8px_rgba(124,196,250,0.22)]'
    : '';

  return (
    <div
      className={`fg-glass rounded-2xl ${interactiveClasses} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
