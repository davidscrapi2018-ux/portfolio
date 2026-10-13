# Portfolio personal — diseño "Lain / sistema"

> Reemplaza al diseño "raíces" (2026-08-24). La escena de raíces, la ventana
> WMP y el panel de contacto se eliminan.

## Objetivo

Portfolio multi-página con estética de terminal en blanco y negro, inspirado
en la *estructura y el tono* de danielpozarivera.es (nombre grande centrado,
navegación lateral, etiquetas tipo `// SISTEMA`), pero con código, textos y
arte propios. El fondo es la ilustración de Lain que David usa como fondo de
pantalla.

## Rutas

| Ruta          | Contenido |
|---------------|-----------|
| `/`           | Inicio: nombre, subtítulo con efecto de escritura, nav izquierda, redes derecha |
| `/proyectos`  | Lista tipo "registro" de proyectos (`data/projects.ts`) |
| `/sobre-mi`   | Bio, stack (chips), "Ahora mismo" (`data/about.ts`) |
| `/contacto`   | Lista de vías de contacto (`data/contact.ts`) |
| `/curriculum` | Descarga del CV si `data/contact.ts → cvUrl` existe; si no, "Próximamente" |

Todo estático (SSG), sin backend.

## Identidad

- Nombre: **DAVID LOZADA**
- Subtítulo: **TÉCNICO EN SISTEMAS MICROINFORMÁTICOS Y REDES** (se escribe
  letra a letra con cursor parpadeante; respeta `prefers-reduced-motion`).
- Fuentes (Google, vía `next/font`): **Syncopate** 700 para títulos,
  **Space Mono** 400/700 para todo lo demás.
- Paleta: negro `#050505`, texto `#ececec`, apagado `#8a8a8a`, líneas
  `rgba(255,255,255,.12)`. Sin color de acento.

## Fondo

`public/lain.jpg` (736×465, baja resolución) a pantalla completa con
`object-fit: cover`, en escala de grises. Encima:
- scrim oscuro: suave en `/`, fuerte (~85 %) en páginas internas;
- scanlines (gradiente repetido) + grano animado (SVG `feTurbulence`
  desplazándose) que disimulan la baja resolución.
La animación de grano se desactiva con `prefers-reduced-motion`.

## Componentes

- `Background` — imagen + scrim + scanlines + grano. Prop `dim`.
- `SideNav` — enlaces con icono SVG inline a las 4 páginas (izquierda).
- `SocialNav` — iconos: GitHub, LinkedIn, Instagram, Gmail (derecha).
- `Typewriter` — client component para el subtítulo.
- `PageShell` — layout de páginas internas: enlace `// VOLVER_AL_SISTEMA`,
  eyebrow, título Syncopate, subtítulo de terminal, contenido.

En móvil (<720px) las navs del inicio pasan a una fila bajo el nombre.

## Datos

```ts
// data/contact.ts
export const contact = {
  email: "davidscrapi2018@gmail.com",
  github: "https://github.com/davidscrapi2018-ux",
  linkedin: "https://www.linkedin.com/in/david-elicer-lozada-l%C3%B3pez-31b47b407/",
  instagram: "https://www.instagram.com/daviid_l_/",
  cvUrl: "", // vacío → /curriculum muestra "Próximamente"
};

// data/projects.ts
export type Project = {
  title: string; year: string; description: string;
  tags: string[]; url: string; repoUrl?: string;
};

// data/about.ts → bio: string[]; stack: string[]; now: {title, text}[]
```

El texto de "Sobre mí" es un borrador para que David lo edite.

## Fuera de alcance

Vídeo de fondo, blog, formulario de contacto, i18n, tests automatizados
(verificación manual + capturas con Playwright).
