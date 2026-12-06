# TOLGRIM DISCS — Archivo Musical Personal

<p align="center">
  <a href="https://tolgrim-arch.github.io/tolgrim-discs/" target="_blank">
    <img src="https://img.shields.io/badge/%E2%96%B6%20ABRIR%20P%C3%81GINA%20EN%20VIVO-TOLGRIM%20DISCS-4F46E5?style=for-the-badge&logo=githubpages&logoColor=white" alt="Abrir TOLGRIM DISCS en GitHub Pages" height="48" />
  </a>
</p>

WebApp musical estilo Apple Music construida con **Astro** y **Tailwind CSS v4**, que reúne **80 canciones** de **45 artistas** de mi colección personal (Queen, Tyler, The Creator, Eminem, Mother Mother, Elton John, Led Zeppelin, Radiohead, Tame Impala, Pink Floyd, King Crimson y más) con portadas oficiales en alta resolución (`600×600`) y **reproductor de adelantos de audio de 30 segundos** en vivo mediante la **iTunes Search API**.

---

## Evolución del Diseño

### v3 — Explorar Aleatorio, Recomendados & 80 Canciones
Nueva vista **Explorar** con aleatoriedad real en cada carga (Fisher-Yates sin duplicados), sección **Recomendados para ti**, botón **Mezclar** al instante y catálogo ampliado a **80 canciones** y **45 artistas**, además de vistas por **Géneros**, **Origen** y página **404**.

![TOLGRIM DISCS v3 — Explorar Aleatorio & Recomendados](./docs/screenshots/v3-explorar-aleatorio.jpg)

### v2 — Modo Oscuro, Glassmorphism & HoloMosaic WebGL2
Rediseño completo a modo oscuro 60-30-10 con acento índigo eléctrico (`#4F46E5`), cápsula de reproducción flotante con tocadiscos interactivo y fondo `HoloMosaic` perlado.

![TOLGRIM DISCS v2 — Modo Oscuro & Glassmorphism](./docs/screenshots/v2-dark-glass.jpg)

### v1 — Vista Explorar & Reproductor Persistente
Interfaz estilo Apple Music con banners editoriales difuminados, portadas reales vía iTunes Search API y barra de reproducción funcional de 30 segundos.

![TOLGRIM DISCS v1 — Vista Explorar](./docs/screenshots/v1-explorar.jpg)

---

## Stack Tecnológico
- **Framework:** [Astro](https://astro.build/) (AppShell con sidebar fija, componentes modulares, rutas estáticas y dinámicas).
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) con `@tailwindcss/vite`, `@import "tailwindcss";` y tokens **60-30-10** en `@theme`.
- **Datos:** API externa (**iTunes Search API**) + JSON estructurado local (`src/data/tracks.json`, `src/data/artists.json`, `src/data/decades.json`).

---

## Arquitectura y Rutas (6 páginas, 4 vistas dinámicas)
- `/` — Vista **Explorar** con banners editoriales, selección esencial, tracklist interactivo de Queen y décadas.
- `/canciones` — Catálogo completo de 43 canciones con búsqueda, filtros por década/género y **estado vacío**.
- `/canciones/[slug]` — Ficha de canción estilo página de álbum con botón de reproducción conectado al reproductor global.
- `/artistas/[slug]` — Perfil de banda/artista (24 artistas) con discografía reproducible en formato *tracklist*.
- `/decadas/[decada]` — Exploración cronológica (`60s`, `70s`, `80s`, `90s`, `00s`, `10s`).
- `/acerca` — Curaduría personal y arquitectura técnica.

---

## Instalación y Uso Local
```bash
git clone https://github.com/Tolgrim-arch/tolgrim-discs.git
cd tolgrim-discs
npm install
npm run dev
npm run build
```
