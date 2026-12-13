# Frozen Gamepad Studios — Website

Official studio website for **Frozen Gamepad Studios**, built with **React 19**, **TypeScript (strict)**, **Tailwind CSS v4**, and **Vite 6**, pre-configured for **GitHub Pages** (`https://frozengamepaddev.github.io/website/`).

## Architecture (LLD)

```text
src/
├── domain/          # Pure TypeScript models, selectors, validation & transport contracts (zero React imports)
├── data/            # Frozen studio content repositories (games, timeline, pillars, profile)
├── design-system/   # Glacial token layer (tokens.css) + accessible UI primitives (Button, Modal, Surface, FreezeLine)
├── hooks/           # Focused hooks (IntersectionObserver scroll-spy, reduced motion, base-URL asset resolver)
├── features/        # Cohesive feature slices (navigation, hero, games, studio, contact, footer)
├── app/             # Composition root (App.tsx) + ErrorBoundary
└── __tests__/       # Vitest unit tests covering pure domain logic
```

## Quick Customization Checklist

1. **Add Live Store Links** (`Unparallel 2D` & `Gravity Board 2D`):
   - Open `src/data/gamesRepository.ts`, update `storeLinks[].url`, and set `isPlaceholder: false`.
2. **Swap Contact Email, Socials & Live Form Backend**:
   - Update `src/data/studioProfile.ts` with real email & social URLs.
   - Implement `IContactTransport` in `src/domain/contact/contactService.ts` (e.g., Formspree or Resend) and wire it in `src/app/App.tsx`.
3. **Replace Screenshot Placeholders**:
   - Drop real screenshots into `public/media/` and replace `<GameVisualPlaceholder />` in `src/features/games/GameCard.tsx` and `GameDossierModal.tsx`.

## Commands

```bash
npm install
npm run dev        # Local development server
npm test           # Run Vitest domain unit tests
npm run build      # Typecheck + production build for GitHub Pages
npm run preview    # Preview production bundle locally
```

## Deploying to GitHub Pages

1. Push this repository to `https://github.com/frozengamepaddev/website.git` on the `main` branch.
2. In GitHub → **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` will automatically run tests, build, and deploy to `https://frozengamepaddev.github.io/website/`.
