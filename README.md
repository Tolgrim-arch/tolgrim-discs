# BIZARRE ARCHIVE — Archivo Musical de JoJo's Bizarre Adventure

Archivo web editorial construido con **Astro** y **Tailwind CSS v4** que documenta **20 referencias musicales icónicas** (Queen, King Crimson, Metallica, Fleetwood Mac, Pink Floyd, Red Hot Chili Peppers, David Bowie, AC/DC y más) detrás de los personajes y Stands de *JoJo's Bizarre Adventure*.

Diseñado como puerta de entrada **sin spoilers** para que cualquier amante del rock clásico, progresivo o metal descubra la correlación entre cada canción y su contraparte en el manga.

---

## Stack Tecnológico
- **Framework:** [Astro](https://astro.build/) (Layouts reutilizables, componentes modulares, enrutamiento estático y dinámico).
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) con `@tailwindcss/vite`, `@import "tailwindcss";` y tokens de diseño nativos en `@theme` siguiendo la **regla 60-30-10**.
- **Datos:** JSON estructurado local (`src/data/tracks.json`, `src/data/artists.json`, `src/data/parts.json`) con helpers de interconexión en `src/lib/archive.ts`.

---

## Arquitectura y Rutas
- `/` — Portada editorial, estadísticas del archivo, selección destacada, **Especial Queen & Yoshikage Kira** y acceso por Parte.
- `/canciones` — Catálogo completo de 20 canciones con búsqueda en vivo, filtros por Parte y Género, y manejo de **estado vacío**.
- `/canciones/[slug]` — Vista dinámica de detalle: portada tipográfica 1:1, metadatos musicales, **El Personaje (sin spoilers)**, **Correlación Música ↔ Manga** y referencias relacionadas.
- `/artistas/[slug]` — Vista dinámica por banda/artista (ej. `/artistas/queen`) con biografía y discografía presente en el archivo.
- `/partes/[parte]` — Vista dinámica por Parte del manga (Partes 4, 5, 6 y 7) con sinopsis para nuevos lectores y catálogo filtrado.
- `/acerca` — Propósito editorial y guía rápida para empezar a leer JoJo's.

---

## Instalación y Uso Local

### Requisitos
- Node.js 18+ y npm.

### Comandos
```bash
# 1. Clonar el repositorio
git clone https://github.com/Tolgrim-arch/BIZARRE-ARCHIVE-API.git
cd BIZARRE-ARCHIVE-API

# 2. Instalar dependencias
npm install

# 3. Levantar servidor de desarrollo
npm run dev

# 4. Compilar para producción
npm run build

# 5. Previsualizar build de producción
npm run preview
```

---

## Estructura del Proyecto
```text
src/
├── components/
│   ├── Footer.astro
│   ├── Header.astro
│   ├── TrackCard.astro
│   └── VinylArtwork.astro
├── data/
│   ├── artists.json
│   ├── parts.json
│   └── tracks.json
├── layouts/
│   └── BaseLayout.astro
├── lib/
│   └── archive.ts
├── pages/
│   ├── index.astro
│   ├── acerca.astro
│   ├── artistas/[slug].astro
│   ├── canciones/index.astro
│   ├── canciones/[slug].astro
│   └── partes/[parte].astro
└── styles/
    └── global.css
```
