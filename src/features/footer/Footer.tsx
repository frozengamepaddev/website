import type { StudioProfile } from '@/domain/studio/types';
import { resolveAssetUrl } from '@/hooks/useAssetUrl';

interface FooterProps {
  readonly profile: StudioProfile;
}

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4E9F2] bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 overflow-hidden rounded-lg bg-[#04041F] p-0.5">
            <img
              src={resolveAssetUrl('LogoMain.png')}
              alt={`${profile.name} mark`}
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="font-display text-sm font-bold text-[#0B0E2C]">
              {profile.name}
            </p>
            <p className="text-xs text-[#7682A4]">
              © {year} {profile.name}. All rights reserved.
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm text-[#4A5578]"
        >
          <a href="#games" className="transition hover:text-[#0B0E2C]">
            Games
          </a>
          <a href="#studio" className="transition hover:text-[#0B0E2C]">
            About
          </a>
          <a href="#journey" className="transition hover:text-[#0B0E2C]">
            Journey
          </a>
          <a href="#contact" className="transition hover:text-[#0B0E2C]">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
