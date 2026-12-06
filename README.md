<div align="center">
  <img src="public/favicon.svg" width="70" alt="">
  <h1>Tolgrim Discs</h1>
  <p><strong>Un archivo musical personal para descubrir, explorar y escuchar.</strong></p>
  <p>
    <a href="https://tolgrim-arch.github.io/tolgrim-discs/"><strong>Explorar la demo →</strong></a>
    &nbsp;·&nbsp;
    <a href="https://tolgrim-arch.github.io/tolgrim-discs/canciones/">Ver el catálogo</a>
  </p>
</div>

![Vista de Explorar en Tolgrim Discs, con navegación lateral, portadas y reproductor flotante](docs/screenshots/explorar-desktop.jpg)

Tolgrim Discs reúne **105 canciones de 58 artistas** en una colección navegable por artista, género, país de origen y década. La vista de inicio renueva la selección al entrar o pulsar **Mezclar**. El reproductor flotante permite seguir escuchando un adelanto mientras se navega entre el catálogo y las fichas.

## Diseño e implementación

| Decisión | Cómo se traduce en la aplicación |
| :--- | :--- |
| **Descubrimiento y búsqueda** | Explorar genera selecciones sin duplicados. El catálogo ofrece búsqueda y filtros por género y década, con un estado vacío y una opción para restablecer los filtros. |
| **Reproducción continua al navegar** | La barra global conserva su estado entre vistas con `transition:persist` de Astro. Ofrece controles de reproducción, progreso, volumen y salto entre pistas. |
| **Identidad visual** | Una paleta oscura con acento índigo da protagonismo a las portadas. La interfaz combina tarjetas editoriales, un reproductor inspirado en un tocadiscos y un mosaico WebGL2. |

<details>
<summary>Ver la evolución de la interfaz</summary>

| Primera versión | Rediseño oscuro | Vista Explorar |
| :---: | :---: | :---: |
| ![Primera versión de Explorar](docs/screenshots/v1-explorar.jpg) | ![Rediseño oscuro con reproductor flotante](docs/screenshots/v2-dark-glass.jpg) | ![Explorar con selecciones aleatorias](docs/screenshots/v3-explorar-aleatorio.jpg) |

</details>

## Arquitectura

La aplicación usa **Astro 5, TypeScript y Tailwind CSS 4**. El catálogo curado vive en JSON y Astro genera las páginas estáticas a partir de esos datos. Durante la compilación, la integración con **iTunes Search API** busca portadas y adelantos por título y artista, con **Deezer** como alternativa cuando corresponde. El navegador reproduce los adelantos disponibles de unos 30 segundos. La disponibilidad depende de los proveedores.

| Componente | Código |
| :--- | :--- |
| Catálogo y relaciones entre canciones, artistas y décadas | [`src/data`](src/data) · [`archive.ts`](src/lib/archive.ts) |
| Búsqueda de portadas, selección de coincidencias y caché | [`itunes.ts`](src/lib/itunes.ts) |
| Estructura de navegación y reproductor global | [`BaseLayout.astro`](src/layouts/BaseLayout.astro) · [`PlayerBar.astro`](src/components/PlayerBar.astro) |
| Fondo WebGL2 y estilos compartidos | [`HoloMosaicBg.astro`](src/components/HoloMosaicBg.astro) · [`global.css`](src/styles/global.css) |

GitHub Actions compila el sitio al actualizar `main` y lo publica en [GitHub Pages](https://tolgrim-arch.github.io/tolgrim-discs/). La arquitectura combina generación estática, APIs externas y reproducción en el cliente.

## Desarrollo local

```bash
git clone https://github.com/Tolgrim-arch/tolgrim-discs.git
cd tolgrim-discs
npm ci
npm run dev
```

Abre la URL que indica Astro con la ruta base `/tolgrim-discs/`. Usa `npm run build` para generar la versión estática y `npm run preview` para probarla. Las consultas de portadas y adelantos requieren acceso a Internet.

---

Diseño, desarrollo y curaduría por [Damian (Tolgrim)](https://github.com/Tolgrim-arch).
