# Wanderlust Explorer

## Description
Wanderlust Explorer is a travel experience discovery platform built with React and Next.js. It helps users find activities around the world in a fast, visual, and personalized way through text search, category filters, and a favorites system.

## Features
- **Browse 100 travel experiences** across five categories: Adventure, Culture, Food, Wellness, and Nature.
- **Text search** using a case-insensitive regular expression matched against experience titles.
- **Combined filters** by category and destination, applied together with search.
- **Shareable, URL-driven filters** — the current search, category, and destination are reflected in the URL query params (`?search=...&category=...&location=...`) and prefill the inputs on page reload.
- **Favorites** — save and remove experiences from any card, with a live counter in the navbar. Managed with React Context and `useState`, no external state library.
- **Experience detail page** — full information for each experience at `/experiences/[id]`.
- **Responsive design** with an active-route-aware navbar.
- **"No results found" state** when filters return zero matches.

## Tech Stack
- React 19
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4

## Design References
- **Airbnb**: visual exploration with consistent cards, visible filters, and clear hierarchy for fast scanning.
- **Viator**: activity discovery approach showing key info (category, price, rating, location) to support low-friction booking decisions.
- **Forest Explorer** (GSIC/UVA): color palette (sage green hero, clean white background) and rounded heading typography.
- **Why this style**: combining a visual marketplace pattern with actionable filters improves usability, conversion, and trust for a tourism experiences MVP.

## Project Structure
```
src/
├── app/
│   ├── page.tsx                    # Home (landing + featured experiences)
│   ├── experiences/
│   │   ├── page.tsx                 # Explorer (search + filters)
│   │   └── [id]/page.tsx            # Experience detail
│   ├── favorites/page.tsx           # Saved experiences
│   ├── profile/page.tsx             # User profile
│   └── layout.tsx / globals.css
├── components/
│   ├── Navbar.tsx
│   ├── FilterBar.tsx
│   ├── ExperienceCard.tsx
│   ├── ExperienceGrid.tsx
│   └── LoadingSkeleton.tsx
├── context/
│   └── FavoritesContext.tsx         # Favorites state (Context + useState)
├── hooks/
│   └── useExperiences.ts            # URL-synced filtering logic (regex search)
└── data/
    └── experiences.ts               # Dataset of 100 experiences
```

## Installation and Setup
1. Clone the repository.
2. Move into the project folder:

```bash
cd nextjs-wanderlust-explorer
```

3. Install dependencies:

```bash
npm install
```

4. Run the development server:

```bash
npm run dev
```

5. Open the app at:

```text
http://localhost:3000
```

## Challenges Overcome
- **Regex-based search**: implemented case-insensitive title matching with `RegExp`, escaping special characters (`(`, `[`, `*`, etc.) from user input to avoid runtime errors.
- **URL state synchronization**: filters (search, category, location) are read from and written to the URL via `useSearchParams` and `router.push`, so filtered views are shareable and survive page reloads.
- **Dynamic route params in Next.js 16**: `params` in `experiences/[id]/page.tsx` is now a `Promise`, requiring the page component to be `async` and `await` the value before use.
- **Reusable architecture**: consolidated filtering logic into a single custom hook (`useExperiences`) and a single `FilterBar` component, avoiding duplicated state between the Home and Explorer views.
- **Image optimization**: migrated to `next/image` with keyword-matched images (via LoremFlickr) instead of fully random stock photos, plus priority loading for above-the-fold cards to improve LCP.

## Favorites Persistence
Favorites are kept in memory via React Context for the current session. `localStorage` persistence was considered optional per the project rubric and was not implemented.
