import type { ReactNode } from 'react';

interface SectionShellProps {
  readonly id: string;
  readonly eyebrow?: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly action?: ReactNode;
  readonly surface?: 'default' | 'subtle';
  readonly children: ReactNode;
}

export function SectionShell({
  id,
  eyebrow,
  title,
  subtitle,
  action,
  surface = 'default',
  children,
}: SectionShellProps) {
  const bgClass =
    surface === 'subtle'
      ? 'bg-[#F3F6FB] border-y border-[#E4E9F2]'
      : 'bg-[#FAFBFD]';

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-20 py-20 sm:py-28 ${bgClass}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {eyebrow ? (
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1D4ED8]">
                {eyebrow}
              </p>
            ) : null}
            <h2
              id={`${id}-heading`}
              className="text-3xl font-bold tracking-tight text-[#0B0E2C] sm:text-4xl"
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-3 text-base leading-relaxed text-[#4A5578]">
                {subtitle}
              </p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
