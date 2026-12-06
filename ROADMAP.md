# ROADMAP.md — BIZARRE ARCHIVE

Target: **100/100 (Excelente)** per `RUBRICA.md` and `DESIGN.md`.
Deadline: **Monday, Dec 7, 23:59 hrs**.

---

## Phase 1: Project Scaffolding & Tailwind v4.3 Setup
- [ ] Initialize Astro project (`npm create astro@latest` / manual clean setup) with TypeScript strict mode.
- [ ] Install and configure **Tailwind CSS v4.3** (`@tailwindcss/vite` + `@import "tailwindcss";`).
- [ ] Define **60-30-10** design tokens and typography (`Syne` / `Plus Jakarta Sans` / `JetBrains Mono`) inside `@theme` in `src/styles/global.css`.
- [ ] Create base layout (`src/layouts/BaseLayout.astro`) with SEO meta tags, responsive `Header` (with working mobile menu), and `Footer`.
- [ ] **Commit:** `feat: scaffold Astro project with Tailwind CSS v4.3 and base layout`

## Phase 2: Structured Data Layer (Tracks, Artists & Parts)
- [ ] Create `src/data/artists.json` featuring 15 iconic bands/artists (**20 tracks total**):
  - **Queen** (dedicated spotlight, 4 tracks): *Killer Queen* & *Another One Bites the Dust* (Yoshikage Kira, Part 4), *Bohemian Rhapsody* (Ungalo, Part 6), *Made in Heaven* (Enrico Pucci, Part 6).
  - **Pink Floyd:** *Shine On You Crazy Diamond* (Josuke Higashikata, Part 4).
  - **Red Hot Chili Peppers:** *Red Hot Chili Pepper* (Akira Otoishi, Part 4).
  - **Deep Purple:** *Highway Star* (Yuya Fungami, Part 4).
  - **King Crimson:** *In the Court of the Crimson King* (Diavolo, Part 5).
  - **Metallica:** *Metallica* (Risotto Nero, Part 5).
  - **The Rolling Stones:** *Sticky Fingers* (Bruno Bucciarati, Part 5).
  - **Prince:** *The Gold Experience* (Giorno Giovanna, Part 5).
  - **Black Sabbath:** *Black Sabbath* (Polpo, Part 5).
  - **Jimi Hendrix:** *Purple Haze* (Pannacotta Fugo, Part 5).
  - **Aerosmith:** *Aerosmith* (Narancia Ghirga, Part 5).
  - **Foo Fighters:** *Foo Fighters* (F.F., Part 6).
  - **Whitesnake:** *Whitesnake* (Enrico Pucci, Part 6).
  - **Fleetwood Mac:** *Tusk* (Johnny Joestar, Part 7).
  - **David Bowie:** *Scary Monsters* (Diego Brando, Part 7).
  - **AC/DC:** *Dirty Deeds Done Dirt Cheap* (Funny Valentine, Part 7).
  - **Rainbow:** *Catch the Rainbow* (Blackmore, Part 7).
- [ ] Create `src/data/tracks.json` with full schema: `slug`, `title`, `artistSlug`, `album`, `year`, `genre`, `duration`, `standName`, `standUser`, `partSlug`, `partName`, `characterBio` (spoiler-free, in Spanish), `mangaCorrelation` (in Spanish), `cover`.
- [ ] Create `src/data/parts.json` with Part metadata (Part 4, Part 5, Part 6, Part 7) and newcomer-friendly synopsis in Spanish.
- [ ] Create `src/lib/archive.ts` helper functions for clean cross-referencing (tracks by artist, tracks by Part, related tracks, safe lookups).
- [ ] **Commit:** `data: add structured JSON datasets for tracks, artists, and JoJo parts`

## Phase 3: Core Pages & Interconnected Dynamic Views (6 Pages Total)
- [ ] **`/` (`src/pages/index.astro`):** Editorial hero, archive stats, featured tracks showcase, Queen spotlight section, and quick Part navigation.
- [ ] **`/canciones` (`src/pages/canciones/index.astro`):** Full catalog with interactive client-side search + genre/Part filters and **empty-state UI** when no tracks match.
- [ ] **`/canciones/[slug]` (`src/pages/canciones/[slug].astro`):** Dynamic detail page:
  - Album artwork (1:1), musical metadata.
  - **El Personaje** (spoiler-free intro for newcomers, e.g., Yoshikage Kira).
  - **Correlación Música ↔ Manga** (how the song mirrors the character/Stand).
  - Cross-links to Artist (`/artistas/[slug]`) and Part (`/partes/[parte]`).
  - Related tracks section.
- [ ] **`/artistas/[slug]` (`src/pages/artistas/[slug].astro`):** Dynamic Artist profile (e.g., `/artistas/queen` showcasing all Queen songs & their JoJo characters).
- [ ] **`/partes/[parte]` (`src/pages/partes/[parte].astro`):** Dynamic JoJo Part page with newcomer overview + all tracks from that Part.
- [ ] **`/acerca` (`src/pages/acerca.astro`):** Editorial mission ("¿Por qué JoJo's y la música?"), curation criteria, and reading guide for beginners.
- [ ] **Commits:** Progressive `feat:` commits per page group (home + catalog, dynamic detail + artist/part views, about page).

## Phase 4: Visual Polish (2026 Standard) & Mobile-First QA
- [ ] Verify 60-30-10 color balance and WCAG contrast across all components.
- [ ] Add subtle micro-interactions (card hover lift, border glow, smooth transitions).
- [ ] Audit responsive layouts at **`360px`**, **`768px`**, and **`1440px+`** — zero `overflow-x`.
- [ ] Verify all internal links and empty states work without console errors.
- [ ] **Commit:** `style: refine 2026 editorial typography, micro-interactions, and responsive layout`

## Phase 5: Build Verification, Documentation & Final Push
- [ ] Run `npm run build` (`astro build`) and confirm zero errors/warnings.
- [ ] Write complete `README.md` (Spanish/English clear instructions: description, stack, local setup `npm install` / `npm run dev` / `npm run build`, project structure).
- [ ] Final push to `main` well before **Monday, Dec 7, 23:59 hrs**.
- [ ] **Commit:** `docs: add complete README with installation and architecture guide`
