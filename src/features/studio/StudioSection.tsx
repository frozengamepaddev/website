import type {
  EngineeringPillar,
  StudioProfile,
  TimelineMilestone,
} from '@/domain/studio/types';
import { FreezeLine } from '@/design-system/FreezeLine';
import { SectionShell } from '@/design-system/SectionShell';
import { Surface } from '@/design-system/Surface';

interface StudioSectionProps {
  readonly profile: StudioProfile;
  readonly pillars: readonly EngineeringPillar[];
  readonly timeline: readonly TimelineMilestone[];
}

export function StudioSection({
  profile,
  pillars,
  timeline,
}: StudioSectionProps) {
  return (
    <>
      {/* About & Engineering Philosophy */}
      <SectionShell
        id="studio"
        eyebrow="Studio // Craft & Architecture"
        title="Built Like Systems. Felt Like Magic."
        subtitle="We believe crisp game feel and disciplined Low-Level Design are two halves of the same craft."
      >
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Studio Narrative */}
          <Surface className="p-7 lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7CC4FA]">
                About {profile.name}
              </span>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#C9E8FF]">
                {profile.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[#7CC4FA]/15 pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5D7AA3]">
                Studio Location
              </p>
              <p className="mt-1 text-sm font-medium text-[#E4F1FF]">
                {profile.locationPlaceholder}
              </p>
            </div>
          </Surface>

          {/* 4 Engineering Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar) => (
              <Surface key={pillar.id} interactive className="p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#7CC4FA]">
                    {pillar.index}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E4F1FF]/70" />
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#E4F1FF]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9BB8DB]">
                  {pillar.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {pillar.patterns.map((pattern) => (
                    <span
                      key={pattern}
                      className="rounded-md border border-[#7CC4FA]/15 bg-[#050625] px-2 py-0.5 font-mono text-[10px] text-[#C9E8FF]"
                    >
                      {pattern}
                    </span>
                  ))}
                </div>
              </Surface>
            ))}
          </div>
        </div>
      </SectionShell>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FreezeLine label="DEVLOG TIMELINE" />
      </div>

      {/* Studio Journey Timeline */}
      <SectionShell
        id="journey"
        eyebrow="Evolution // 2023 — 2026"
        title="The Game Dev Journey"
        subtitle="From foundational Unity prototypes and custom Editor drawers to two shipped mobile releases and a Unity 6 Metroidvania."
      >
        <div className="relative">
          {/* Vertical rail on desktop */}
          <div
            className="pointer-events-none absolute top-4 bottom-4 left-4 hidden w-px bg-gradient-to-b from-[#E4F1FF]/60 via-[#7CC4FA]/30 to-transparent md:block"
            aria-hidden="true"
          />

          <ol className="space-y-6">
            {timeline.map((milestone) => (
              <li key={milestone.id} className="relative md:pl-12">
                <span
                  className="hidden md:block absolute top-6 left-[11px] h-2.5 w-2.5 rounded-full bg-[#E4F1FF] fg-freeze-glow"
                  aria-hidden="true"
                />
                <Surface className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="rounded-md border border-[#7CC4FA]/30 bg-[#0A1038] px-2.5 py-1 font-mono text-xs font-semibold text-[#E4F1FF]">
                        {milestone.period}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7CC4FA]">
                        {milestone.phase}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#E4F1FF]">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9BB8DB]">
                    {milestone.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {milestone.projects.map((project) => (
                      <span
                        key={project}
                        className="rounded-full border border-[#7CC4FA]/20 bg-[#050625] px-3 py-1 font-mono text-[11px] text-[#C9E8FF]"
                      >
                        {project}
                      </span>
                    ))}
                  </div>
                </Surface>
              </li>
            ))}
          </ol>
        </div>
      </SectionShell>
    </>
  );
}
