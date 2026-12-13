import type { ReactNode } from 'react';
import type { GameStatus } from '@/domain/studio/types';

type BadgeTone = GameStatus | 'neutral' | 'placeholder';

interface BadgeProps {
  readonly tone: BadgeTone;
  readonly children: ReactNode;
  readonly withDot?: boolean;
  readonly className?: string;
}

const TONE_STYLES: Record<BadgeTone, string> = {
  released:
    'border-teal-300/35 bg-teal-400/10 text-teal-200',
  'in-development':
    'border-[#7CC4FA]/40 bg-[#7CC4FA]/12 text-[#C9E8FF]',
  prototype:
    'border-indigo-300/30 bg-indigo-400/10 text-indigo-200',
  neutral:
    'border-[#7CC4FA]/20 bg-[#0D1238]/80 text-[#9BB8DB]',
  placeholder:
    'border-amber-300/30 bg-amber-400/10 text-amber-200',
};

const DOT_STYLES: Record<BadgeTone, string> = {
  released: 'bg-teal-300 shadow-[0_0_8px_rgba(94,234,212,0.85)]',
  'in-development': 'bg-[#7CC4FA] shadow-[0_0_8px_rgba(124,196,250,0.85)]',
  prototype: 'bg-indigo-300',
  neutral: 'bg-[#9BB8DB]',
  placeholder: 'bg-amber-300',
};

export function Badge({
  tone,
  children,
  withDot = false,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide uppercase ${TONE_STYLES[tone]} ${className}`}
    >
      {withDot ? (
        <span className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[tone]}`} aria-hidden="true" />
      ) : null}
      {children}
    </span>
  );
}
