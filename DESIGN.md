# DESIGN.md — BIZARRE ARCHIVE (JoJo's Musical Reference Archive)

> **Language rule:** Documentation/code comments in English. **All user-facing UI and website copy must be in Spanish.**

## 1. Concept & Editorial Direction
Interactive archive documenting the real-world musical references (prog rock, classic rock, metal, pop) behind the Stands and characters of *JoJo's Bizarre Adventure*.
- **Target audience (Entry point):** Designed for **newcomers who do not know JoJo's**. Each entry briefly introduces the character (spoiler-free) and explains the **thematic, lyrical, or aesthetic correlation** between the real song and its manga counterpart to spark interest in reading the manga.
- **Visual approach:** 2026 editorial fashion/vinyl magazine aesthetic. Typographic, high-contrast, intentional negative space—avoiding generic "anime wiki" visuals.
- **Stack:** Astro + Tailwind CSS v4.3 (`@import "tailwindcss";` + `@theme`).
- **Data source:** Local structured JSON (`src/data/tracks.json` and `src/data/artists.json`) for zero downtime and fast static/dynamic builds.

---

## 2. Color System — 60 / 30 / 10 Rule
Defined natively via `@theme` in `src/styles/global.css`:

| Ratio | Role | CSS Token | Hex | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **60%** | Dominant background | `--color-bg` | `#0B0A0F` | Main background (warm obsidian black, reduces eye strain, frames album art). |
| **30%** | Surfaces & typography | `--color-surface` / `--color-ink` | `#16141F` / `#F4F1EA` | Cards, panels, subtle borders (`#2A2638`), and warm cream body text (AAA contrast). |
| **10%** | Strategic accent | `--color-accent` | `#D4AF37` (Editorial Gold) | CTAs, Part/Stand badges, `:hover` states, active indicators. |

*Note:* Secondary micro-accent (`--color-accent-alt: #9D4EDD`, subtle JoJo purple) reserved strictly for minor Stand tags or faint glows without breaking 60-30-10.

---

## 3. Typography & 2026 Visual Standards
- **Display / Headings:** `Syne` or `Playfair Display` (editorial magazine/vinyl cover feel).
- **Body / UI:** `Plus Jakarta Sans` or `Inter` (high legibility across mobile/desktop).
- **Metadata / Codes:** `JetBrains Mono` (years, duration, Part numbers).
- **Principles:** Intentional negative space, consistent 1:1 album covers, subtle micro-interactions (`transition-transform`, border highlights).

---

## 4. Page Architecture & Dynamic Interconnection
Meets and exceeds **≥ 5 navigable pages** and **> 3 interconnected dynamic views**:

1. **`/` (Home):** Editorial hero, archive stats, featured tracks (*King Crimson*, *Killer Queen*, *Tusk*), and quick navigation by Part.
2. **`/canciones` (Dynamic Catalog):** Full track listing with client-side filtering (genre, decade, search) and **empty-state handling**.
3. **`/canciones/[slug]` (Dynamic Track Detail):**
   - Album cover, year, genre, duration, musical context.
   - **El Personaje (Spoiler-free):** Brief character intro for newcomers.
   - **Correlación Música ↔ Manga:** How lyrics/tone/energy mirror the character or Stand ability.
   - Cross-links to artist profile (`/artistas/[slug]`) and JoJo Part (`/partes/[parte]`).
   - **Related References** (same genre or Part).
4. **`/artistas/[slug]` (Dynamic Artist Profile):** Brief band bio, origin, era, and all their tracks in the archive (e.g., Queen → *Killer Queen*, *Another One Bites the Dust*, *Bohemian Rhapsody*).
5. **`/partes/[parte]` (Dynamic Part Filter):** Cross-filtered references grouped by JoJo Part (*Part 4: Diamond is Unbreakable*, *Part 5: Golden Wind*, *Part 6: Stone Ocean*, *Part 7: Steel Ball Run*, etc.).
6. **`/acerca` (Curation & Methodology):** Project overview, selection criteria, and credits.

---

## 5. Data Schema Example
```json
{
  "slug": "killer-queen",
  "title": "Killer Queen",
  "artistSlug": "queen",
  "artistName": "Queen",
  "album": "Sheer Heart Attack",
  "year": 1974,
  "genre": "Glam Rock",
  "duration": "3:01",
  "standName": "Killer Queen",
  "standUser": "Yoshikage Kira",
  "partSlug": "part-4",
  "partName": "Part 4: Diamond is Unbreakable",
  "characterBio": "Un oficinista obsesionado con llevar una vida tranquila y pasar desapercibido en el pueblo de Morioh, ocultando una doble vida siniestra.",
  "mangaCorrelation": "La canción de Queen describe a alguien sofisticado, encantador y letal al instante ('dynamite with a laser beam'), reflejando exactamente la fachada elegante de Kira y el poder explosivo de su Stand.",
  "cover": "/images/covers/killer-queen.jpg"
}
```

---

## 6. Responsive Strategy (Mobile-First)
- **Mobile (`360px`):** 1-column layout, accessible mobile menu, `px-4`, zero `overflow-x`.
- **Tablet (`768px`):** 2-column catalog grid, 2-column detail header.
- **Desktop (`1440px+`):** `max-w-7xl` container, 3–4 column grid, full horizontal nav.
