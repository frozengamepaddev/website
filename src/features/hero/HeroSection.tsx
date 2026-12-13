import { ArrowRight } from 'lucide-react';
import type { StudioProfile } from '@/domain/studio/types';
import type { CatalogCounts } from '@/domain/studio/catalog';
import { resolveAssetUrl } from '@/hooks/useAssetUrl';
import { Badge } from '@/design-system/Badge';
import { Button } from '@/design-system/Button';

interface HeroSectionProps {
  readonly profile: StudioProfile;
  readonly counts: CatalogCounts;
}

export function HeroSection({ profile, counts }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="border-b border-[#E4E9F2] bg-[#FAFBFD] pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Intro */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#1D4ED8]">
              Independent Game Studio · Est. {profile.foundedYear}
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0B0E2C] sm:text-5xl lg:text-[3.5rem]">
              {profile.tagline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4A5578] sm:text-lg">
              {profile.subTagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="lg" href="#games">
                Explore Our Games
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="lg" href="#studio">
                About the Studio
              </Button>
            </div>

            {/* Quiet factual summary row */}
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-[#E4E9F2] pt-6">
              <div>
                <dt className="text-xs font-medium text-[#7682A4]">Released</dt>
                <dd className="mt-1 font-display text-2xl font-bold text-[#0B0E2C]">
                  {counts.released}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#7682A4]">In Progress</dt>
                <dd className="mt-1 font-display text-2xl font-bold text-[#0B0E2C]">
                  {counts['in-development']}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#7682A4]">Prototypes</dt>
                <dd className="mt-1 font-display text-2xl font-bold text-[#0B0E2C]">
                  {counts.prototype}+
                </dd>
              </div>
            </dl>
          </div>

          {/* Framed Studio Emblem & Current Slate */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#E4E9F2] bg-white p-3 shadow-[0_20px_50px_-24px_rgba(11,14,44,0.18)]">
              <div className="flex items-center justify-center rounded-2xl bg-[#04041F] px-8 py-10">
                <img
                  src={resolveAssetUrl('LogoMain.png')}
                  alt="Frozen Gamepad Studios emblem"
                  className="h-48 w-48 object-contain sm:h-56 sm:w-56"
                />
              </div>

              <div className="px-3 pt-4 pb-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7682A4]">
                    Current Slate
                  </span>
                  <Badge tone="released" withDot>
                    2 Games Out
                  </Badge>
                </div>

                <ul className="mt-3 divide-y divide-[#EEF2F8] text-sm">
                  <li className="flex items-center justify-between py-2">
                    <span className="font-medium text-[#0B0E2C]">Unparallel 2D</span>
                    <span className="text-xs text-[#4A5578]">Arcade · Released</span>
                  </li>
                  <li className="flex items-center justify-between py-2">
                    <span className="font-medium text-[#0B0E2C]">Gravity Board 2D</span>
                    <span className="text-xs text-[#4A5578]">Puzzle · Released</span>
                  </li>
                  <li className="flex items-center justify-between py-2">
                    <span className="font-medium text-[#0B0E2C]">Project DD</span>
                    <span className="text-xs text-[#1D4ED8]">Metroidvania · In Dev</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
