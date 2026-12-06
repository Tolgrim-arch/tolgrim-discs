# AGENTS.md — BIZARRE ARCHIVE Project Rules

## Source of Truth
Before writing or modifying any code, always align with:
1. **`RUBRICA.md`** (local, gitignored): Non-negotiable grading criteria targeting **100/100 (Excelente)**.
2. **`DESIGN.md`**: Visual identity, 60-30-10 color system, page architecture, and data schema.
3. **`ROADMAP.md`**: Execution phases and milestones.

## Language Rules
- **Code, comments, commit messages, and documentation (`DESIGN.md`, `ROADMAP.md`, `AGENTS.md`):** English.
- **Website UI, navigation, copy, character bios, and musical correlations:** Spanish (accessible, spoiler-free, written to welcome newcomers to *JoJo's Bizarre Adventure*).

## Technical Constraints (Strict)
- **Framework:** Astro (`astro.build`). Reusable layouts, modular components, clean static & dynamic routing (`[slug]`, `[parte]`), zero build errors (`npm run build`).
- **Styling:** Tailwind CSS **v4.3** native syntax only (`@import "tailwindcss";` and `@theme` tokens in `src/styles/global.css`).
  - No v3 syntax (`tailwind.config.js` unless required, no legacy directives).
  - No arbitrary pixel values (`w-[347px]`) or unnecessary inline styles.
  - Strict adherence to the **60-30-10** color ratio.
- **Dynamic Data:** Structured local JSON (`src/data/`). Must support **> 3 interconnected dynamic views** (catalog → track detail → artist profile → JoJo Part filter) + **empty-state / error handling**.
- **Responsive (Mobile-First):** Must render cleanly at `360px`, `768px`, and `1440px+` with zero horizontal overflow (`overflow-x`).

## Git & Delivery Discipline
- Commit progressively using **Conventional Commits** (`feat:`, `style:`, `data:`, `fix:`, `docs:`). Never dump everything in 1–2 giant commits.
- **Co-authoring (Mandatory):** Always include `Co-authored-by: Codex <noreply@openai.com>` in every commit message.
- Keep `.gitignore` clean (never commit `node_modules/`, `.astro/`, `dist/`, or `RUBRICA.md`).
- **Hard deadline:** Monday, Dec 7, 23:59. Zero commits on `main` after the deadline.
