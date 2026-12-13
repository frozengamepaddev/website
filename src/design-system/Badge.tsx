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
  released: 'bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-200',
  'in-development': 'bg-blue-50 text-blue-800 ring-1 ring-inset ring-blue-200',
  prototype: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200',
  neutral: 'bg-[#F2F5FA] text-[#4A5578] ring-1 ring-inset ring-[#E4E9F2]',
  placeholder: 'bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200',
};

const DOT_STYLES: Record<BadgeTone, string> = {
  released: 'bg-emerald-500',
  'in-development': 'bg-blue-500',
  prototype: 'bg-slate-400',
  neutral: 'bg-slate-400',
  placeholder: 'bg-slate-400',
};

export function Badge({
  tone,
  children,
  withDot = false,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${TONE_STYLES[tone]} ${className}`}
    >
      {withDot ? (
        <span
          className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[tone]}`}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  );
}
