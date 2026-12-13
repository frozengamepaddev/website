import { ArrowDownRight, Cpu, Gamepad2, Layers, Sparkles } from 'lucide-react';
import type { StudioProfile } from '@/domain/studio/types';
import type { CatalogCounts } from '@/domain/studio/catalog';
import { resolveAssetUrl } from '@/hooks/useAssetUrl';
import { Button } from '@/design-system/Button';
import { FreezeLine } from '@/design-system/FreezeLine';
import { CryoFieldCanvas } from './CryoFieldCanvas';

interface HeroSectionProps {
  readonly profile: StudioProfile;
  readonly counts: CatalogCounts;
}

export function HeroSection({ profile, counts }: HeroSectionProps) {
  const telemetry = [
    {
      icon: Gamepad2,
      value: `${counts.released}`,
      label: 'Released Titles',
      detail: 'Unparallel 2D · Gravity Board 2D',
    },
    {
      icon: Sparkles,
      value: `${counts['in-development']}`,
      label: 'In Active Production',
      detail: 'Project DD (Unity 6)',
    },
    {
      icon: Layers,
      value: `${counts.prototype}+`,
      label: 'Lab & Jam Builds',
      detail: 'Kenney Jam · 2D/3D R&D',
    },
    {
      icon: Cpu,
      value: 'C# · Unity',
      label: 'Core Stack',
      detail: 'State Machines & Solvers',
    },
  ] as const;

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#7CC4FA]/12 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Atmospheric radial glow & grid */}
      <div
        className="pointer-events-none absolute inset-0 fg-grid-bg opacity-65"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[#7CC4FA]/10 blur-[130px]"
        aria-hidden="true"
      />
      <CryoFieldCanvas />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Studio thesis */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#7CC4FA]/25 bg-[#0A0F33]/80 px-3.5 py-1.5 font-mono text-xs text-[#C9E8FF]">
              <span className="h-2 w-2 rounded-full bg-teal-300 fg-animate-pulse-slow" />
              <span>EST. {profile.foundedYear} · 2 SHIPPED TITLES · UNITY 6 IN DEV</span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-[#E4F1FF] sm:text-5xl lg:text-6xl">
              {profile.tagline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9BB8DB] sm:text-lg">
              {profile.subTagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="lg" href="#games">
                Explore Released Games
                <ArrowDownRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="lg" href="#studio">
                Engineering &amp; Journey
              </Button>
            </div>
          </div>

          {/* Right column: Studio Emblem Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#7CC4FA]/20 via-transparent to-[#E4F1FF]/15 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-3xl border border-[#7CC4FA]/30 bg-[#04041F] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#5D7AA3]">
                  <span>FGS // EMBLEM</span>
                  <span>0°C PRECISION</span>
                </div>

                <div className="my-4 flex items-center justify-center rounded-2xl bg-[#04041F] p-4">
                  <img
                    src={resolveAssetUrl('LogoMain.png')}
                    alt="Frozen Gamepad Studios primary emblem"
                    className="h-56 w-56 object-contain drop-shadow-[0_0_28px_rgba(124,196,250,0.22)] sm:h-64 sm:w-64"
                  />
                </div>

                <FreezeLine label="FROZEN GAMEPAD" className="mt-2" />
              </div>
            </div>
          </div>
        </div>

        {/* Studio Telemetry Strip */}
        <div className="mt-16 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {telemetry.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="fg-glass rounded-xl px-4 py-4 transition hover:border-[#7CC4FA]/35"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xl font-semibold text-[#E4F1FF] sm:text-2xl">
                    {item.value}
                  </span>
                  <Icon className="h-4 w-4 text-[#7CC4FA]" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-xs font-medium text-[#C9E8FF]">
                  {item.label}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#5D7AA3]">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
