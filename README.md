# RESONANCE — Archivo Editorial de Música

WebApp musical estilo Apple Music construida con **Astro** y **Tailwind CSS v4**, que reúne **20 clásicos esenciales** del rock, progresivo y metal (1960–1999) con portadas oficiales en alta resolución (`600×600`) y **reproductor de adelantos de audio de 30 segundos** en vivo mediante la **iTunes Search API**.

---

## Stack Tecnológico
- **Framework:** [Astro](https://astro.build/) (AppShell reutilizable, componentes modulares, rutas estáticas y dinámicas).
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) con `@tailwindcss/vite`, `@import "tailwindcss";` y tokens de diseño **60-30-10** en `@theme`.
- **Datos:** API externa (**iTunes Search API**) + JSON estructurado local (`src/data/tracks.json`, `src/data/artists.json`, `src/data/decades.json`).

---

## Arquitectura y Rutas (6 páginas, 4 vistas dinámicas)
- `/` — Vista **Explorar** con banners editoriales, selección esencial, tracklist interactivo de Queen y décadas.
- `/canciones` — Catálogo completo de 20 canciones con búsqueda, filtros por década/género y **estado vacío**.
- `/canciones/[slug]` — Ficha de canción estilo página de álbum con botón de reproducción conectado al reproductor global.
- `/artistas/[slug]` — Perfil de banda/artista con discografía reproducible en formato *tracklist*.
- `/decadas/[decada]` — Exploración cronológica (`60s`, `70s`, `80s`, `90s`).
- `/acerca` — Curaduría y arquitectura técnica.

---

## Instalación y Uso Local
```bash
git clone https://github.com/Tolgrim-arch/resonance-music-archive.git
cd resonance-music-archive
npm install
npm run dev
npm run build
```
