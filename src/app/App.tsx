import { useMemo } from 'react';
import { STUDIO_PROFILE } from '@/data/studioProfile';
import { GAMES_REPOSITORY } from '@/data/gamesRepository';
import { ARCHITECTURE_PILLARS } from '@/data/architecturePillars';
import { JOURNEY_TIMELINE } from '@/data/journeyRepository';
import { countGamesByStatus } from '@/domain/studio/catalog';
import { PlaceholderContactTransport } from '@/domain/contact/contactService';
import { useActiveSection } from '@/hooks/useActiveSection';
import { Navbar, type NavItem } from '@/features/navigation/Navbar';
import { HeroSection } from '@/features/hero/HeroSection';
import { GamesSection } from '@/features/games/GamesSection';
import { StudioSection } from '@/features/studio/StudioSection';
import { ContactSection } from '@/features/contact/ContactSection';
import { Footer } from '@/features/footer/Footer';
import { ErrorBoundary } from './ErrorBoundary';

const NAV_ITEMS: readonly NavItem[] = [
  { id: 'games', label: 'Games' },
  { id: 'studio', label: 'Craft' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = ['hero', 'games', 'studio', 'journey', 'contact'] as const;

/**
 * Composition Root:
 * Wires domain repositories and transport adapters into feature modules.
 * Swap `PlaceholderContactTransport` here when connecting a live contact backend.
 */
const contactTransport = new PlaceholderContactTransport();

export function App() {
  const activeSectionId = useActiveSection(SECTION_IDS);
  const catalogCounts = useMemo(
    () => countGamesByStatus(GAMES_REPOSITORY),
    [],
  );

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#04041F] text-[#E4F1FF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#E4F1FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#04041F]"
        >
          Skip to main content
        </a>

        <Navbar
          studioName={STUDIO_PROFILE.name}
          items={NAV_ITEMS}
          activeSectionId={activeSectionId}
          githubUrl={STUDIO_PROFILE.repoUrl}
        />

        <main id="main-content">
          <HeroSection profile={STUDIO_PROFILE} counts={catalogCounts} />
          <GamesSection games={GAMES_REPOSITORY} />
          <StudioSection
            profile={STUDIO_PROFILE}
            pillars={ARCHITECTURE_PILLARS}
            timeline={JOURNEY_TIMELINE}
          />
          <ContactSection
            profile={STUDIO_PROFILE}
            transport={contactTransport}
          />
        </main>

        <Footer profile={STUDIO_PROFILE} />
      </div>
    </ErrorBoundary>
  );
}
