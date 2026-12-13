import type { StudioProfile } from '@/domain/studio/types';
import { resolveAssetUrl } from '@/hooks/useAssetUrl';
import { FreezeLine } from '@/design-system/FreezeLine';

interface FooterProps {
  readonly profile: StudioProfile;
}

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#7CC4FA]/12 bg-[#030318] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FreezeLine label="FROZEN GAMEPAD STUDIOS" className="mb-10" />

        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <img
              src={resolveAssetUrl('LogoMain.png')}
              alt={`${profile.name} mark`}
              className="h-8 w-8 rounded-md border border-[#7CC4FA]/20 bg-[#04041F] object-contain p-0.5"
            />
            <div>
              <p className="font-display text-sm font-semibold text-[#E4F1FF]">
                {profile.name}
              </p>
              <p className="font-mono text-xs text-[#5D7AA3]">
                © {year} {profile.name}. All rights reserved.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[#9BB8DB]">
            <a href="#games" className="transition hover:text-[#E4F1FF]">
              Games
            </a>
            <a href="#studio" className="transition hover:text-[#E4F1FF]">
              Engineering
            </a>
            <a href="#journey" className="transition hover:text-[#E4F1FF]">
              Journey
            </a>
            <a href="#contact" className="transition hover:text-[#E4F1FF]">
              Contact
            </a>
            <a
              href={profile.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#E4F1FF]"
            >
              Source
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
