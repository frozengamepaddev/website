import type {
  EngineeringPillar,
  StudioProfile,
  TimelineMilestone,
} from '@/domain/studio/types';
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
      {/* About & Principles */}
      <SectionShell
        id="studio"
        surface="subtle"
        eyebrow="About"
        title="Small Studio, Careful Craft"
        subtitle="How we think about making games—from the first prototype to launch day."
      >
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Studio Story */}
          <Surface className="flex flex-col justify-between p-7 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-lg font-bold text-[#0B0E2C]">
                {profile.name}
              </h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#4A5578]">
                {profile.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[#EEF2F8] pt-5">
              <p className="text-xs font-medium text-[#7682A4]">Based in</p>
              <p className="mt-0.5 text-sm font-semibold text-[#0B0E2C]">
                {profile.locationPlaceholder}
              </p>
            </div>
          </Surface>

          {/* 4 Studio Principles */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar) => (
              <Surface key={pillar.id} className="p-6">
                <span className="text-xs font-semibold text-[#1D4ED8]">
                  {pillar.index}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#0B0E2C]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5578]">
                  {pillar.summary}
                </p>
              </Surface>
            ))}
          </div>
        </div>
      </SectionShell>

      {/* Studio Journey Timeline */}
      <SectionShell
        id="journey"
        eyebrow="Journey"
        title="From First Prototypes to Shipped Games"
        subtitle="A look at how Frozen Gamepad Studios grew between 2023 and 2026."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {timeline.map((milestone) => (
            <Surface key={milestone.id} className="p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#EEF2FA] px-3 py-1 text-xs font-semibold text-[#0B0E2C]">
                  {milestone.period}
                </span>
                <span className="text-xs font-medium text-[#7682A4]">
                  {milestone.phase}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-[#0B0E2C]">
                {milestone.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5578]">
                {milestone.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {milestone.projects.map((project) => (
                  <span
                    key={project}
                    className="rounded-full bg-[#F3F6FB] px-3 py-1 text-xs font-medium text-[#4A5578]"
                  >
                    {project}
                  </span>
                ))}
              </div>
            </Surface>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
