import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { resolveAssetUrl } from '@/hooks/useAssetUrl';
import { Button } from '@/design-system/Button';

export interface NavItem {
  readonly id: string;
  readonly label: string;
}

interface NavbarProps {
  readonly studioName: string;
  readonly items: readonly NavItem[];
  readonly activeSectionId: string;
}

export function Navbar({
  studioName,
  items,
  activeSectionId,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E9F2] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          <div className="h-9 w-9 overflow-hidden rounded-lg bg-[#04041F] p-0.5 shadow-sm">
            <img
              src={resolveAssetUrl('LogoMain.png')}
              alt={`${studioName} logo`}
              className="h-full w-full object-contain"
            />
          </div>
          <span className="font-display text-base font-bold tracking-tight text-[#0B0E2C]">
            {studioName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {items.map((item) => {
            const isActive = activeSectionId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EEF2FA] text-[#0B0E2C]'
                    : 'text-[#4A5578] hover:text-[#0B0E2C]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex">
          <Button variant="primary" size="sm" href="#contact">
            Get in Touch
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-[#E4E9F2] p-2 text-[#0B0E2C] md:hidden cursor-pointer"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#E4E9F2] bg-white px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  activeSectionId === item.id
                    ? 'bg-[#EEF2FA] text-[#0B0E2C]'
                    : 'text-[#4A5578] hover:bg-[#F5F7FC] hover:text-[#0B0E2C]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 border-t border-[#E4E9F2] pt-3">
              <Button
                variant="primary"
                size="sm"
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Get in Touch
              </Button>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
