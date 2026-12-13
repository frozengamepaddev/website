import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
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
  readonly githubUrl: string;
}

export function Navbar({
  studioName,
  items,
  activeSectionId,
  githubUrl,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#7CC4FA]/12 bg-[#04041F]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4FA] rounded-lg"
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-[#7CC4FA]/25 bg-[#04041F] p-0.5 transition group-hover:border-[#E4F1FF]/60">
            <img
              src={resolveAssetUrl('LogoMain.png')}
              alt={`${studioName} logo`}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-tight text-[#E4F1FF]">
              {studioName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CC4FA]/80">
              Indie Game Studio
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {items.map((item) => {
            const isActive = activeSectionId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#E4F1FF]'
                    : 'text-[#9BB8DB] hover:text-[#E4F1FF]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    className="absolute inset-x-3.5 -bottom-[17px] h-0.5 rounded-full bg-[#E4F1FF] fg-freeze-glow"
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="secondary"
            size="sm"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
          <Button variant="primary" size="sm" href="#games">
            Play Catalog
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-[#7CC4FA]/25 p-2 text-[#E4F1FF] md:hidden cursor-pointer"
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
          className="border-t border-[#7CC4FA]/15 bg-[#060626]/95 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  activeSectionId === item.id
                    ? 'bg-[#7CC4FA]/15 text-[#E4F1FF]'
                    : 'text-[#9BB8DB] hover:bg-[#7CC4FA]/10 hover:text-[#E4F1FF]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex gap-2 border-t border-[#7CC4FA]/15 pt-3">
              <Button
                variant="secondary"
                size="sm"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="primary"
                size="sm"
                href="#games"
                onClick={() => setMobileOpen(false)}
                className="flex-1"
              >
                Explore Games
              </Button>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
