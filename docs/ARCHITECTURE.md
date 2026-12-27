# ARCHITECTURE.md — Portafolio Web "Atlas Celeste"

Documento maestro de ingeniería de software, arquitectura de contenido, diseño visual, entorno de desarrollo e infraestructura CI/CD. Toda decisión de implementación debe ajustarse a esta especificación.

> **Revisión:** 2026-12-21 (`docs/revision-arquitectura`). Versiones verificadas contra el registro npm y los releases de GitHub en esa fecha.

---

## 1. Propósito y Alcance del Producto

### 1.1 Objetivo
Construir un portafolio web profesional que funcione como **puerta de entrada ejecutable al CV** (escaneable por un reclutador en menos de 60 segundos) y como **plataforma escalable** para publicar proyectos de software y demos técnicas interactivas a largo plazo.

### 1.2 Alcance del MVP (v1.0)
- **Idioma:** Español exclusivo en el MVP, con **100 % de los textos de interfaz centralizados** en diccionarios tipados (`src/data/site.es.ts` y `src/data/timeline.es.ts`) para facilitar correcciones de redacción y futura localización (`en`).
- **Modo visual:** Exclusivamente **Arena Clara** en el MVP. Todos los colores, superficies y tipografías se consumen mediante Design Tokens (`src/styles/tokens.css`) para habilitar modo oscuro en v2 redefiniendo solo las variables `--raw-*`, sin modificar componentes.
- **Dominio:** `https://carlos-carrasco.dev` es un **placeholder válido**. Debe reemplazarse por el dominio definitivo antes de cerrar el Hito 4.
- **Proyectos iniciales (3):**
  1. `telleva` — Caso de estudio técnico de práctica profesional (estado: `en-mejora`, documentando arquitectura actual y rediseño planificado).
  2. `arrival` — MVP académico funcional desplegado en Vercel (estado: `publicado`, frontend con `localStorage`, explicando alcance y trade-offs).
  3. `portafolio-atlas` — Caso de estudio de este mismo sitio (estado: `publicado`, arquitectura Content-as-Code, optimización estática y pipeline AWS).
- **Laboratorio técnico inicial (2 demos):**
  1. `LAB-01` — Demo de Landing Page interactiva con **Anime.js v5** (trazado vectorial SVG `stroke-dashoffset` y parallax suave controlado por scroll).
  2. `LAB-02` — Demo de Landing Page interactiva integrando componentes de **ReactBits** (solo componentes sin WebGL) en una isla de React aislada.
- **Canales de contacto:** Descarga directa de CV (`/cv/CV-Carlos-Carrasco.pdf`), correo con copia en un clic, enlace a GitHub y soporte opcional para LinkedIn (oculto automáticamente si la URL está vacía en configuración).

### 1.3 Requisitos No Funcionales (RNF)
- **Rendimiento:** LCP < 1.5 s y puntaje Lighthouse >= 95 en escritorio y móvil. Las rutas informativas (`/`, `/proyectos`, `/proyectos/[slug]`, `404`) entregan **0 KB de runtime de framework (sin React)**; sus interacciones usan `<script>` nativos de Astro. Las demos pesadas viven aisladas en `/lab/[slug]` y se hidratan bajo demanda.
- **Mantenibilidad (regla de los 5 minutos):** Agregar un proyecto requiere únicamente crear un archivo `.mdx` en `src/content/projects/` y añadir sus imágenes. Agregar una demo requiere crear su componente en `src/components/labs/` y un `.mdx` en `src/content/labs/` que lo importe; no se edita ningún esquema, registro ni página.
- **Accesibilidad:** Cumplimiento estricto de `prefers-reduced-motion: reduce`, contraste **WCAG AA** en todo texto (ver tabla de uso de tokens en §3.1), foco visible, alternativa **Vista Lista** para la navegación orbital (y degradación automática a lista limpia en pantallas móviles) y contenido usable sin JavaScript (mejora progresiva).
- **Costo operativo:** Objetivo de $0 USD/mes en hosting y CI/CD (excluyendo el costo anual del dominio). El costo real de S3/CloudFront depende de las condiciones de capa gratuita vigentes en la cuenta AWS y puede generar centavos; se verifica en el Hito 4. El Plan B (Cloudflare Pages) garantiza $0.

---

## 2. Stack Tecnológico y Versiones Vigentes (Dic 2026)

> **Regla crítica de versiones:** Respetar exactamente estas versiones mayores y patrones de importación. No generar código heredado de Astro 4/5/6, Tailwind 3, Zod 3 ni Anime.js v3/v4.

| Capa | Tecnología | Versión objetivo | Notas obligatorias de integración |
| :--- | :--- | :--- | :--- |
| **Runtime** | Node.js LTS | `24.x` (`node:24-bookworm-slim`) | Paridad estricta entre Docker local y GitHub Actions. Astro 7 exige Node `>= 22.23.4`. |
| **Framework SSG** | Astro | `^7.5.0` | Compilador `.astro` en Rust (HTML estricto), Vite 8 (Rolldown), Fonts API nativa estable. |
| **Integraciones** | `@astrojs/react`, `@astrojs/mdx` | `^7.1.0`, `^8.0.0` | Instaladas en el bootstrap (§6.1) y registradas manualmente en `astro.config.mjs` (§5.1). |
| **Islas UI** | React + `react-dom` | `^19.3.0` | Uso **exclusivo** en demos de `/lab/[slug]`. Prohibido en rutas informativas. |
| **Estilos** | Tailwind CSS + `@tailwindcss/vite` | `^4.3.0` | **Prohibido usar `@astrojs/tailwind`** (deprecado). Plugin de Vite y CSS-first (`@import "tailwindcss";`). |
| **Tipado** | TypeScript + `@astrojs/check` | `^6.0.0`, `^0.9.12` | **Fijar TypeScript en 6.x**: `@astrojs/check` solo admite `typescript ^5 \|\| ^6` (la 7.x ya existe en npm). Instalar siempre con rango explícito. |
| **Validación** | Zod 4 (vía Astro) | Integrado en Astro 7 | Importar siempre `import { z } from 'astro/zod';`. Usar la API de Zod 4 (`z.url()`, no `z.string().url()`). |
| **Animaciones** | Anime.js | `^5.1.0` | API modular ESM (`animate`, `createTimeline`, `createScope`, `onScroll`, `svg`). Prohibida sintaxis legacy `anime({ targets })`. |
| **Componentes Demo** | ReactBits | CLI (`shadcn` / `jsrepo`) | Código fuente TS + Tailwind copiado en `src/components/labs/`. Requiere `components.json` y alias `@/*` (§5.4). Solo componentes **sin WebGL** (prohibidos `three`, `ogl`, `@react-three/*`); colores refactorizados a tokens. |
| **Iconografía** | `@lucide/astro` / `lucide-react` / SVG inline | `^1.94.0` | `@lucide/astro` en componentes `.astro`; `lucide-react` solo en `/lab/[slug]`. Lucide no incluye iconos de marca: GitHub y LinkedIn van como SVG inline en `BrandIcons.astro`. **Prohibido el uso de emojis.** |

---

## 3. Dirección Visual: "Atlas Celeste Ilustrado"

Estética de cuaderno astronómico e ingeniería técnica sobre papel arena cálido: amplio espacio en blanco, líneas divisorias de 1 px, gráficos vectoriales SVG ligeros (cero WebGL ni 3D pesado) y tipografía editorial combinada con metadatos monoespaciados.

### 3.1 Design Tokens (`src/styles/tokens.css`)

Arquitectura en dos niveles para evitar referencias circulares:
1. **Variables crudas `--raw-*`** en `:root`: único lugar del proyecto donde existen valores hexadecimales. El modo oscuro de v2 solo redefinirá estas variables.
2. **Tokens semánticos** en `@theme inline`: generan las utilidades de Tailwind (`bg-canvas`, `text-ink`, `text-accent-ink`...). `--color-*: initial;` desactiva la paleta por defecto de Tailwind, de modo que `bg-red-500` o `text-white` no existen y no compilan a ningún estilo.

Queda prohibido usar colores hexadecimales literales fuera de este archivo (incluidos los atributos `fill`/`stroke` de los SVG: usar `currentColor` o clases semánticas). **Única excepción documentada:** `public/favicon.svg` (al ser un recurso SVG externo no hereda variables CSS), autorizado a usar exclusivamente `#1F1D1A` en modo claro y `#F4F1EA` en `@media (prefers-color-scheme: dark)`, equivalentes a `--raw-ink-primary` y `--raw-bg-primary`.

```css
@import "tailwindcss";

:root {
  /* Superficies (Arena Clara) */
  --raw-bg-primary: #F4F1EA;
  --raw-bg-secondary: #EAE4D8;
  --raw-bg-elevated: #FAF8F3;

  /* Tinta y trazos */
  --raw-ink-primary: #1F1D1A;
  --raw-ink-secondary: #6B655C;
  --raw-on-accent: #FFFFFF;
  --raw-line-subtle: rgba(31, 29, 26, 0.14);
  --raw-line-strong: rgba(31, 29, 26, 0.32);

  /* Acento */
  --raw-accent: #C96442;
  --raw-accent-soft: rgba(201, 100, 66, 0.12);
  --raw-accent-ink: #9E4A2D;
  --raw-accent-ink-hover: #85391F;
}

@theme inline {
  --color-*: initial;

  --color-canvas: var(--raw-bg-primary);
  --color-surface: var(--raw-bg-secondary);
  --color-elevated: var(--raw-bg-elevated);
  --color-ink: var(--raw-ink-primary);
  --color-muted: var(--raw-ink-secondary);
  --color-on-accent: var(--raw-on-accent);
  --color-border-subtle: var(--raw-line-subtle);
  --color-border-strong: var(--raw-line-strong);
  --color-accent: var(--raw-accent);
  --color-accent-soft: var(--raw-accent-soft);
  --color-accent-ink: var(--raw-accent-ink);
  --color-accent-ink-hover: var(--raw-accent-ink-hover);

  --font-display: var(--font-instrument-serif), Georgia, serif;
  --font-sans: var(--font-inter), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), ui-monospace, monospace;

  --radius-sm: 4px;
  --radius-md: 8px;
}
```

**Reglas de uso del acento y contraste (WCAG 2.x, verificado):**

| Token / uso | Combinación | Ratio | Uso permitido |
| :--- | :--- | :--- | :--- |
| `text-ink` | sobre `canvas` / `surface` / `elevated` | 14.91 / 13.28 / 15.84 | Todo texto |
| `text-muted` | sobre `canvas` / `surface` / `elevated` | 5.11 / 4.56 / 5.43 | Texto secundario y metadatos |
| `text-accent-ink` | sobre `canvas` / `surface` / `elevated` | 5.36 / 4.78 / 5.70 | Texto destacado, enlaces y anillo de foco |
| `bg-accent-ink` + `text-on-accent` | blanco sobre `#9E4A2D` | 6.05 | Botones CTA |
| `hover:bg-accent-ink-hover` | blanco sobre `#85391F` | 8.07 | Estado hover/active de CTA |
| `accent` (`#C96442`) | sobre `canvas` / `surface` | 3.46 / 3.08 | **Solo** bordes, iconos y trazos SVG (contraste no textual >= 3:1). **Prohibido para texto.** |
| `accent-soft` | fondo translúcido | — | Fondos de resaltado detrás de texto `ink` |

### 3.2 Tipografía (Astro 7 Fonts API Nativa)
Auto-alojada en tiempo de build vía `fonts` en `astro.config.mjs` (sin peticiones a servidores externos). Las variables CSS que genera Astro usan nombres propios y se mapean en `@theme inline`, nunca con el mismo nombre del token de Tailwind:

| Rol | Familia | Variable de Astro | Token Tailwind |
| :--- | :--- | :--- | :--- |
| Display / Títulos | `Instrument Serif` (solo peso 400) | `--font-instrument-serif` | `font-display` |
| Lectura / Interfaz | `Inter` (`400`, `500`, `600`) | `--font-inter` | `font-sans` |
| Metadatos / Código / Stack | `JetBrains Mono` (`400`, `500`) | `--font-jetbrains-mono` | `font-mono` |

`BaseLayout.astro` debe renderizar en `<head>` un `<Font cssVariable="..." />` (importado de `astro:assets`) por cada familia, con `preload` en la fuente display para favorecer el LCP.

---

## 4. Arquitectura de Información, Rutas y Secciones

Arquitectura **híbrida**: portada ejecutiva continua en `/` más páginas dinámicas dedicadas para casos de estudio y laboratorio.

### 4.1 Mapa de Rutas
- `/` — Portada ejecutiva (Navbar + 6 secciones descritas abajo).
- `/proyectos` — Catálogo completo filtrable por categoría y tecnología (filtro con `<script>` nativo; sin JS se muestran todos los proyectos).
- `/proyectos/[slug]` — Caso de estudio editorial (capítulos: *Contexto y Problema*, *Decisiones de Arquitectura*, *Resultado*, *Siguiente Iteración*).
- `/lab` — Registro completo de demos técnicas.
- `/lab/[slug]` — Lienzo aislado donde se monta exclusivamente la demo importada por su `.mdx`.
- `404` — `src/pages/404.astro`, compilada a `dist/404.html` y servida por CloudFront mediante *Custom Error Responses* (§7.1).

### 4.2 Navbar y Secciones de la Portada (`/`)
**Navbar fija minimalista:** Identificador tipográfico a la izquierda; anclas a `Proyectos`, `Trayectoria`, `Lab`, `Contacto`; botón persistente **Descargar CV (PDF)**. Las anclas se definen en `site.es.ts` con ruta absoluta (`/#proyectos`, `/#trayectoria`, `/#lab`, `/#contacto`) para que funcionen desde cualquier página. `Sobre mí` no figura en la Navbar por decisión de diseño.

1. **Hero — El Observatorio:** Etiqueta de rol en monoespaciada, título Display, propuesta de valor en 2 líneas, botones **Descargar CV** y **Explorar proyectos**, acompañado de un astrolabio/diagrama orbital SVG de trazos finos con micro-coordenadas reactivas al cursor (solo con `pointer: fine` y sin `reduce`).
2. **Sobre mí — Ficha del Observador (`#sobre-mi`):** Resumen breve a la izquierda y ficha técnica clave-valor en monoespaciada a la derecha (Enfoque, Formación, Certificaciones, **Stack principal integrado aquí**, Herramientas). Sin bloques giratorios de etiquetas.
3. **Proyectos — Sistema Planetario (`#proyectos`):** Proyectos destacados representados como planetas ilustrativos 2D en SVG parametrizados desde `projects`, con interruptor obligatorio **Vista Mapa / Vista Lista**. Sin JS se muestra la Vista Lista; en móvil, una media query CSS fuerza la lista vertical ordenada y oculta el interruptor.
4. **Trayectoria — Constelación (`#trayectoria`):** Hitos académicos, práctica profesional y certificaciones (desde `timeline.es.ts`) trazados como nodos de constelación conectados por líneas SVG animadas progresivamente con el scroll.
5. **Laboratorio — Registro de Experimentos (`#lab`):** Tabla/bitácora sobria con códigos (`LAB-01`, `LAB-02`), librería demostrada y enlace a la demo aislada en `/lab/[slug]`.
6. **Contacto — Coordenadas (`#contacto`):** Cierre limpio con correo copiable en un clic (`CopyEmail.astro`), enlace a GitHub, botón de descarga de CV y enlace condicional a LinkedIn.

### 4.3 Política de Interactividad e Hidratación

| Ámbito | Tecnología permitida | Prohibido |
| :--- | :--- | :--- |
| `/`, `/proyectos`, `/proyectos/[slug]`, `404` | Componentes `.astro` + `<script>` nativos de Astro (empaquetados por Vite) + Anime.js v5 donde aplique + `@lucide/astro` | React, `lucide-react`, directivas `client:*` |
| `/lab/[slug]` | Islas React importadas en el `.mdx` de la demo con `client:visible` (o `client:only="react"` si depende de APIs del navegador), `lucide-react`, Anime.js, ReactBits sin WebGL | WebGL / 3D, colores hexadecimales en componentes |

Reglas comunes:
- **Mejora progresiva:** todo contenido es legible y navegable sin JavaScript; los scripts solo enriquecen (toggle, filtro, copiado, animaciones).
- **Movimiento reducido:** toda animación con Anime.js se crea dentro de `createScope({ mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' } })`. Si `reduceMotion` coincide, se renderiza el estado final estático. Las animaciones CSS usan `@media (prefers-reduced-motion: reduce)`.
- **Textos de scripts** (por ejemplo, "Correo copiado") se leen desde `site.es.ts` y se pasan al DOM mediante atributos `data-*`; nunca se escriben en el script.

---

## 5. Arquitectura de Contenido Escalable (Content-as-Code)

### 5.1 Configuración Base (`astro.config.mjs`)

```js
// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // TODO(hito-4): reemplazar el placeholder por el dominio definitivo.
  site: 'https://carlos-carrasco.dev',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory', // /proyectos/telleva -> /proyectos/telleva/index.html (coincide con la CloudFront Function)
  },
  integrations: [react(), mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Instrument Serif',
      cssVariable: '--font-instrument-serif',
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['400', '500', '600'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: ['400', '500'],
    },
  ],
});
```

### 5.2 Esquemas de Colecciones (`src/content.config.ts`)

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  LAB_LIBRARIES,
  PLANET_STYLES,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
} from './lib/taxonomy';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        code: z.string().regex(/^PRJ-\d{2}$/),
        title: z.string(),
        summary: z.string().max(160),
        category: z.enum(PROJECT_CATEGORIES),
        status: z.enum(PROJECT_STATUSES).default('publicado'),
        featured: z.boolean().default(false),
        order: z.number().int().positive(),
        planetStyle: z.enum(PLANET_STYLES).default('geometric'),
        date: z.coerce.date(),
        stack: z.array(z.string()).min(1),
        cover: image().optional(),
        coverAlt: z.string().min(1).optional(),
        repoUrl: z.url().optional(),
        demoUrl: z.url().optional(),
      })
      .refine((data) => !data.cover || Boolean(data.coverAlt), {
        error: 'coverAlt es obligatorio cuando se define cover',
        path: ['coverAlt'],
      }),
});

const labs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/labs' }),
  schema: z.object({
    code: z.string().regex(/^LAB-\d{2}$/),
    title: z.string(),
    description: z.string().max(180),
    library: z.enum(LAB_LIBRARIES),
    focus: z.string(),
    order: z.number().int().positive(),
    date: z.coerce.date(),
  }),
});

export const collections = { projects, labs };
```

Convenciones:
- El slug de cada entrada es el nombre del archivo (`telleva.mdx` → `/proyectos/telleva`).
- Los listados se ordenan por `order` y, en caso de empate, por `code`.
- Las páginas dinámicas renderizan el cuerpo con `render(entry)` de `astro:content`.

### 5.3 Demos del Laboratorio (sin registro central)
Cada demo se importa directamente en su `.mdx` con su directiva de hidratación. `/lab/[slug].astro` solo renderiza `<Content />` dentro del lienzo aislado; no existe `componentKey` ni mapa de componentes.

```mdx
---
code: LAB-01
title: Landing interactiva con Anime.js v5
description: Trazado vectorial SVG y parallax suave controlado por scroll.
library: AnimeJS
focus: Animación SVG y scroll
order: 1
date: 2026-12-21
---
import { site } from '@/data/site.es';
import LabPlaceholder from '@/components/labs/LabPlaceholder.tsx';

<LabPlaceholder client:visible code={frontmatter.code} {...site.labPlaceholder} />
```

En el Hito 1, ambos `.mdx` importan `LabPlaceholder.tsx` y le pasan los textos de `site.labPlaceholder` como props desde el servidor (evitando importar el diccionario `site` completo dentro del componente React cliente). En el Hito 3, cada `.mdx` reemplaza el placeholder por su demo real.

### 5.4 TypeScript (`tsconfig.json`)

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "react",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

El alias `@/*` (sin `baseUrl`, deprecado en TS 6) lo usan los imports de MDX y el CLI de shadcn/ReactBits (`components.json`, creado en el Hito 3).

### 5.5 Estructura de Carpetas

```text
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml              # CI (verify) + CD (deploy) a AWS S3 + CloudFront
├── docs/
│   └── ARCHITECTURE.md             # Este documento
├── public/
│   ├── cv/
│   │   └── CV-Carlos-Carrasco.pdf  # Ruta estable de descarga del CV (placeholder hasta entrega del autor)
│   └── favicon.svg
├── src/
│   ├── assets/                     # Imágenes locales optimizadas por Astro (WebP/AVIF)
│   ├── content/
│   │   ├── projects/               # telleva.mdx, arrival.mdx, portafolio-atlas.mdx
│   │   └── labs/                   # lab-01-anime-landing.mdx, lab-02-reactbits-landing.mdx
│   ├── data/
│   │   ├── site.es.ts              # Textos centralizados, navegación (/#anclas) y canales de contacto
│   │   └── timeline.es.ts          # Nodos de la constelación de trayectoria
│   ├── components/
│   │   ├── layout/                 # Navbar.astro, Footer.astro
│   │   ├── sections/               # HeroObservatory, ObserverCard, PlanetaryProjects, Constellation, LabRegistry, ContactCoords
│   │   ├── svg/                    # Astrolabe.astro, PlanetGlyph.astro, BrandIcons.astro (GitHub, LinkedIn)
│   │   ├── ui/                     # Button.astro, Badge.astro, CopyEmail.astro
│   │   └── labs/                   # Solo React: LabPlaceholder.tsx, LandingAnimeParallax.tsx, LandingReactBits.tsx, reactbits/
│   ├── layouts/
│   │   ├── BaseLayout.astro        # Head, SEO, <Font />, tokens.css
│   │   └── CaseStudyLayout.astro   # Plantilla editorial para /proyectos/[slug]
│   ├── lib/
│   │   ├── taxonomy.ts             # Literales de enums y tipos compartidos (TS puro)
│   │   └── collections.ts          # Helpers de consulta y ordenación de colecciones
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├── proyectos/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   └── lab/
│   │       ├── index.astro
│   │       └── [slug].astro
│   ├── styles/
│   │   ├── tokens.css              # Tailwind v4 + Design Tokens Arena Clara
│   │   └── prose.css               # Tipografía editorial (.prose-atlas) para casos de estudio MDX
│   └── content.config.ts
├── AGENTS.md                       # Reglas operativas breves para Antigravity
├── astro.config.mjs
├── compose.yaml                    # Entorno de desarrollo Docker
├── Dockerfile.dev                  # Imagen Node 24 Bookworm Slim
├── .dockerignore
├── .gitattributes                  # Normalización LF y *.pdf binary
├── .gitignore                      # node_modules, dist, .astro, .env*
├── package.json
├── package-lock.json
└── tsconfig.json
```

### 5.6 Módulos compartidos (`src/lib/`)
- **`src/lib/taxonomy.ts`:** módulo TypeScript puro, sin dependencias de Astro. Exporta las tuplas `as const` (`PROJECT_STATUSES`, `PROJECT_CATEGORIES`, `PLANET_STYLES`, `LAB_LIBRARIES`) y sus tipos unión derivados (`ProjectStatus`, `ProjectCategory`, `PlanetStyle`, `LabLibrary`). Es la única fuente de verdad consumida por `src/content.config.ts`, `src/data/types.ts` y `src/data/site.es.ts`, evitando acoplar los diccionarios a `astro:content`.
- **`src/lib/collections.ts`:** único módulo de `src/lib/` que importa `astro:content`. Exporta `getSortedProjects()`, `getFeaturedProjects()` y `getSortedLabs()`, ordenando por `order` ascendente y desempatando por `code` (`localeCompare`).

---

## 6. Entorno de Desarrollo con Docker

Docker es el **único** entorno de desarrollo y verificación local. No interviene en producción (AWS solo recibe los archivos estáticos compilados en `dist/`). Nunca se ejecuta `npm install` en el host Windows.

### 6.1 Bootstrap inicial (una sola vez, Hito 1)
`Dockerfile.dev` necesita `package.json` y `package-lock.json` para `npm ci`, y `npm create astro` no opera sobre un directorio que ya tiene archivos. Por eso el proyecto se inicializa así:

1. Crear un `package.json` mínimo en la raíz:
   ```json
   {
     "name": "portfolio",
     "type": "module",
     "private": true,
     "engines": { "node": ">=24.0.0 <25" },
     "scripts": {
       "dev": "astro dev",
       "build": "astro build",
       "preview": "astro preview",
       "check": "astro check",
       "astro": "astro"
     }
   }
   ```
2. Resolver dependencias y generar el lockfile en un contenedor efímero, sin crear `node_modules` en el host (PowerShell):
   ```powershell
   docker run --rm -v "${PWD}:/app" -w /app node:24-bookworm-slim sh -c "npm install --package-lock-only astro@^7.5.0 @astrojs/react@^7.1.0 @astrojs/mdx@^8.0.0 react@^19.3.0 react-dom@^19.3.0 tailwindcss@^4.3.0 @tailwindcss/vite@^4.3.0 animejs@^5.1.0 @lucide/astro@^1.94.0 && npm install --package-lock-only -D typescript@^6.0.0 @astrojs/check@^0.9.12 @types/react@^19.0.0 @types/react-dom@^19.0.0"
   ```
3. Crear manualmente `astro.config.mjs` (§5.1), `tsconfig.json` (§5.4) y `src/styles/tokens.css` (§3.1). Es el resultado equivalente a `npx astro add react mdx`, sin depender de prompts interactivos.
4. Levantar el entorno: `docker compose up --build`.

`lucide-react` y las dependencias de ReactBits se agregan en el Hito 3, desde dentro del contenedor.

### 6.2 `Dockerfile.dev`
```dockerfile
FROM node:24-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 4321

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
```

### 6.3 `compose.yaml`
```yaml
services:
  portfolio:
    build:
      context: .
      dockerfile: Dockerfile.dev
    container_name: portfolio-atlas-dev
    ports:
      - "4321:4321"
    volumes:
      - .:/app
      - portfolio_node_modules:/app/node_modules
    environment:
      - CHOKIDAR_USEPOLLING=true # el watcher de Vite 8 lo respeta; necesario con bind mounts en Windows

volumes:
  portfolio_node_modules:
```

### 6.4 `.dockerignore`
```text
node_modules
dist
.astro
.git
.env*
```

### 6.5 Gestión de dependencias (volumen `portfolio_node_modules`)
`portfolio_node_modules` es un volumen **con nombre**: `docker compose up --build` no lo refresca (y `-V` solo renueva volúmenes anónimos). Procedimiento obligatorio:
- **Agregar una dependencia:** `docker compose exec portfolio npm install <paquete>` (o `-D`). Actualiza el volumen y, por el bind mount, `package.json` y `package-lock.json` del host.
- **Tras cambiar de rama o traer un lockfile distinto:** `docker compose exec portfolio npm ci`.
- **Reinicio limpio:** `docker compose down -v` y luego `docker compose up --build`.

### 6.6 Comandos estándar de trabajo
- Levantar entorno: `docker compose up --build`
- Verificación de tipos y esquemas: `docker compose exec portfolio npx astro check`
- Compilación de prueba: `docker compose exec portfolio npm run build`

---

## 7. Infraestructura Cloud (AWS), Subdominios y CI/CD

### 7.1 Topología de Producción
- **Hosting principal:** **Amazon S3** (bucket privado con Origin Access Control — OAC) + **Amazon CloudFront** (distribución CDN global, *default root object* `index.html`).
- **Resolución de rutas limpias:** *CloudFront Function* (runtime `cloudfront-js-2.0`, evento *viewer request*) asociada al comportamiento por defecto:
  ```js
  function handler(event) {
    var request = event.request;
    var uri = request.uri;
    if (uri.endsWith('/')) {
      request.uri = uri + 'index.html';
    } else if (uri.split('/').pop().indexOf('.') === -1) {
      request.uri = uri + '/index.html';
    }
    return request;
  }
  ```
- **Página 404:** un bucket privado con OAC responde **403** (no 404) ante objetos inexistentes. Configurar *Custom Error Responses* en CloudFront:

  | Código de origen | Ruta de respuesta | Código HTTP devuelto | TTL de caché de error |
  | :--- | :--- | :--- | :--- |
  | `403` | `/404.html` | `404` | 60 s |
  | `404` | `/404.html` | `404` | 60 s |

- **Caché HTTP:** los assets con hash (`/_astro/*`) se suben con `Cache-Control: public, max-age=31536000, immutable`; el HTML y el resto de archivos públicos, con `public, max-age=0, must-revalidate` (§7.3).
- **Certificado TLS:** **AWS Certificate Manager (ACM)** gratuito en región **`us-east-1`** cubriendo el dominio y `*.dominio`.
- **Gestión DNS y subdominios sin Nginx:** DNS en **Cloudflare DNS (plan gratuito)** para evitar el costo mensual de Route 53.
  - Los registros que apuntan a CloudFront (apex vía *CNAME flattening* y `www`) y los CNAME de validación de ACM deben estar en modo **DNS only** (nube gris), nunca *Proxied*.
  - Cada proyecto futuro full-stack vive en su propio repositorio y despliegue, enlazado por un registro DNS independiente (`proyecto.dominio`) y referenciado únicamente mediante `demoUrl` en su archivo `.mdx`.
- **Plan B de contingencia:** al producir HTML estático estándar en `dist/`, el sitio puede conectarse directamente a **Cloudflare Pages** cambiando los registros DNS sin modificar código fuente.

### 7.2 Estrategia de Ramas y Git (GitHub Flow)
- **`main` (protegida):** reflejo exacto de producción. Todo merge dispara despliegue automático. Prohibido el push directo tras el commit fundacional. *Branch protection*: PR obligatorio, check requerido `verify` y historial lineal.
- **Prefijos obligatorios (lista única, idéntica en `AGENTS.md`):** `setup/`, `feat/`, `content/`, `fix/`, `refactor/`, `docs/`.
- **Commits semánticos (*Conventional Commits*):** `tipo(alcance): descripción en imperativo` (ej. `feat(projects): implementar vista planetaria SVG con toggle a lista`).
- **Estrategia de integración:** Pull Request hacia `main` + CI en verde + **Squash and Merge** + borrado automático de la rama origen.

### 7.3 Pipeline GitHub Actions (`.github/workflows/deploy.yml`)
Dos jobs: `verify` (en todo PR y push a `main`) y `deploy` (solo push a `main`, tras `verify`, en el *environment* `production`). Solo `deploy` recibe `id-token: write`.

```yaml
name: CI/CD Portafolio Atlas AWS

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

jobs:
  verify:
    name: verify
    runs-on: ubuntu-latest
    steps:
      - name: Descargar repositorio
        uses: actions/checkout@v7

      - name: Configurar Node.js 24 LTS
        uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm

      - name: Instalar dependencias limpias
        run: npm ci

      - name: Verificar tipos TypeScript y esquemas Zod
        run: npx astro check

      - name: Compilar sitio estático
        run: npm run build

      - name: Publicar artefacto dist/
        if: github.event_name == 'push' && github.ref == 'refs/heads/main'
        uses: actions/upload-artifact@v7
        with:
          name: dist
          path: dist/
          if-no-files-found: error
          retention-days: 1

  deploy:
    name: deploy
    needs: verify
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    permissions:
      contents: read
      id-token: write
    steps:
      - name: Descargar artefacto dist/
        uses: actions/download-artifact@v8
        with:
          name: dist
          path: dist

      - name: Autenticar en AWS vía OIDC
        uses: aws-actions/configure-aws-credentials@v6
        with:
          role-to-assume: ${{ secrets.AWS_ROLE_ARN }}
          aws-region: us-east-1

      - name: Subir assets con hash (caché inmutable)
        run: >
          aws s3 sync ./dist s3://${{ secrets.S3_BUCKET_NAME }}
          --exclude "*" --include "_astro/*"
          --cache-control "public, max-age=31536000, immutable"

      - name: Subir HTML y archivos públicos (revalidación)
        run: >
          aws s3 sync ./dist s3://${{ secrets.S3_BUCKET_NAME }}
          --exclude "_astro/*" --delete
          --cache-control "public, max-age=0, must-revalidate"

      - name: Purgar assets obsoletos
        run: >
          aws s3 sync ./dist s3://${{ secrets.S3_BUCKET_NAME }}
          --exclude "*" --include "_astro/*" --delete
          --cache-control "public, max-age=31536000, immutable"

      - name: Invalidar caché en CloudFront
        run: >
          aws cloudfront create-invalidation
          --distribution-id ${{ secrets.CLOUDFRONT_DIST_ID }}
          --paths "/*"
```

El orden de subida (assets → HTML → purga) evita que un HTML nuevo referencie assets aún no subidos o que se borren assets usados por el HTML anterior antes de reemplazarlo.

**Configuración en GitHub:**
- *Environment* `production` con regla de despliegue restringida a la rama `main`.
- Secretos del environment: `AWS_ROLE_ARN`, `S3_BUCKET_NAME`, `CLOUDFRONT_DIST_ID`.

**Rol IAM para OIDC.** Al usar `environment`, el claim `sub` del token tiene la forma `repo:<owner>/<repo>:environment:<nombre>`. Política de confianza:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::<ACCOUNT_ID>:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
          "token.actions.githubusercontent.com:sub": "repo:CarlosCR144/portfolio:environment:production"
        }
      }
    }
  ]
}
```
Permisos mínimos del rol: `s3:ListBucket` sobre el bucket, `s3:PutObject` y `s3:DeleteObject` sobre `bucket/*`, y `cloudfront:CreateInvalidation` sobre la distribución.

### 7.4 Estrategia de Pruebas Progresiva
1. **Nivel 1 (Obligatorio desde Hito 1):** `npx astro check` + validación de esquemas Zod 4 + `npm run build` en cada PR (job `verify`).
2. **Nivel 2 (Post-MVP):** 3 a 5 *smoke tests* E2E con Playwright verificando códigos HTTP 200 en `/`, `/proyectos`, `/lab`, respuesta 404 en una ruta inexistente, disponibilidad del PDF del CV y ausencia de errores de consola en móvil y escritorio.
3. **Nivel 3 (Bajo necesidad):** pruebas unitarias con Vitest solo si se agrega lógica algorítmica compleja en `/lab`.

---

## 8. Plan de Ejecución por Hitos (Antigravity)

Ningún hito se da por terminado hasta que `npx astro check` y `npm run build` ejecuten sin errores dentro del contenedor Docker.

| Hito | Rama sugerida | Entregables concretos | Criterio de cierre |
| :--- | :--- | :--- | :--- |
| **Hito 1: Fundación y Content-as-Code** | `setup/hito-1-base` | Bootstrap (§6.1), `Dockerfile.dev`, `compose.yaml`, `.dockerignore`, `.gitignore`, `package.json` + lockfile (Astro 7, `@astrojs/react ^7.1.0`, MDX, React 19, Tailwind 4, `typescript@^6.0.0`, `@astrojs/check`, Anime.js, `@lucide/astro`), `astro.config.mjs`, `tsconfig.json`, `tokens.css`, `BaseLayout.astro` con `<Font />`, `site.es.ts` y `timeline.es.ts` tipados, `content.config.ts`, 3 `.mdx` de proyectos, 2 `.mdx` de labs con `LabPlaceholder.tsx`, CV placeholder en `public/cv/`, `favicon.svg` y todas las rutas (`/`, `/proyectos`, `/proyectos/[slug]`, `/lab`, `/lab/[slug]`, `404`) sin estilos finales ni animaciones. | Docker levanta en `:4321`, las 5 rutas y sus slugs generan páginas, `404.html` existe en `dist/`, y `astro check` + `npm run build` pasan en verde. |
| **Hito 2: Sistema Visual y Portada Estática** | `feat/hito-2-portada` | Navbar fija con CTA de CV y anclas `/#...`, Hero (*El Observatorio*) con astrolabio SVG estático, Ficha del Observador con stack integrado, Sistema Planetario SVG con toggle Mapa/Lista (`<script>` nativo mínimo, lista por defecto sin JS y forzada en móvil), Constelación de Trayectoria estática, Registro de Lab, Coordenadas de Contacto con `CopyEmail.astro`, filtro de `/proyectos` por categoría y tecnología (`<script>` nativo), `CaseStudyLayout.astro`, `404.astro` con estilo final y diseño responsivo móvil. | Estética Arena Clara fiel a tokens, cero emojis, contraste AA según §3.1, layout móvil limpio y ninguna dependencia de React en rutas informativas. |
| **Hito 3: Interactividad y Laboratorio** | `feat/hito-3-lab-demos` | Micro-interacción del astrolabio SVG y trazado de constelación al scroll con Anime.js v5 + `createScope` (media query `reduceMotion`) en `<script>` nativos de Astro; `components.json` para ReactBits; `lucide-react`; demos reales `LAB-01` (Anime.js + parallax suave) y `LAB-02` (ReactBits sin WebGL, colores en tokens) importadas en sus `.mdx`, reemplazando el placeholder. | El bundle de `/` no incluye el runtime de React, las islas de `/lab/[slug]` se hidratan bajo demanda, `prefers-reduced-motion` verificado y cero degradación de Lighthouse en `/`. |
| **Hito 4: Pipeline CI/CD y Despliegue AWS** | `setup/hito-4-cicd-aws` | `.github/workflows/deploy.yml` (jobs `verify` + `deploy`), environment `production`, rol IAM OIDC con política restringida, bucket S3 privado + CloudFront OAC + CloudFront Function + *Custom Error Responses* 403/404, cabeceras `Cache-Control`, certificado ACM `us-east-1`, registros DNS-only en Cloudflare, *branch protection* de `main` y reemplazo del `site` placeholder por el dominio definitivo. | El PR valida en CI (`verify`), el merge a `main` publica automáticamente en producción, una ruta inexistente devuelve la página 404 con código 404 y el costo mensual queda verificado. |
