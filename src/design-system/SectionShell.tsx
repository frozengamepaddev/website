import type { ReactNode } from 'react';

interface SectionShellProps {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly action?: ReactNode;
  readonly children: ReactNode;
}

export function SectionShell({
  id,
  eyebrow,
  title,
  subtitle,
  action,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#7CC4FA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E4F1FF] fg-freeze-glow" />
              {eyebrow}
            </div>
            <h2
              id={`${id}-heading`}
              className="text-3xl font-bold tracking-tight text-[#E4F1FF] sm:text-4xl"
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-3 text-base leading-relaxed text-[#9BB8DB]">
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
