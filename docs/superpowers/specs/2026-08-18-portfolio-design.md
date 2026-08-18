# Portfolio personal — diseño

## Objetivo

Sitio de una sola página para mostrar proyectos personales de David. Sin
vincularlo a Talven Digital. Debe quedar con la estructura y el diseño
completos desde el primer momento, aunque todavía no haya proyectos reales
que mostrar — los proyectos se irán añadiendo con el tiempo.

## Alcance

- Una sola página (`/`) con tres secciones ancladas: Inicio, Proyectos,
  Contacto.
- Sin backend, sin base de datos, sin CMS. Contenido 100% estático,
  generado en build time.
- Sin autenticación, sin formularios que envíen datos a un servidor (el
  contacto es un `mailto:` y enlaces externos).
- Sin tests automatizados — es un sitio de contenido, no de lógica de
  negocio. La verificación es visual (dev server + revisión manual).

Fuera de alcance (explícitamente no se construye ahora):
- Páginas de detalle por proyecto.
- Blog o sección de artículos.
- Sección "Sobre mí" / "Skills" separada (descartado en las preguntas de
  brainstorming; el usuario pidió solo Inicio + Proyectos + Contacto).
- CMS o edición de contenido desde una UI.

## Stack

- Next.js (App Router) + TypeScript.
- Tailwind CSS para estilos.
- Sin librería de componentes externa (shadcn/ui, etc.) — el sitio es
  pequeño y no lo necesita.
- Despliegue en Vercel, cuenta personal, conectado a un repo nuevo en
  GitHub bajo la cuenta personal (`davidscrapi2018-ux`).

## Estructura de datos de proyectos

Los proyectos viven en un único archivo estático, no en una base de datos:

```ts
// data/projects.ts
export type Project = {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  // vacío al inicio — se añaden objetos aquí a medida que haya proyectos
];
```

Añadir un proyecto al portfolio = añadir un objeto a este array. No hace
falta tocar ningún componente.

## Componentes y flujo de datos

- `app/page.tsx` — compone las tres secciones en orden: Hero, Projects,
  Contact.
- `components/Hero.tsx` — nombre, tagline corta, sin datos externos.
- `components/ProjectsGrid.tsx` — recibe `projects` importado de
  `data/projects.ts`. Renderiza siempre un número fijo de slots
  (`SLOT_COUNT = 6`, constante en el propio componente):
  - Los primeros `projects.length` slots (hasta `SLOT_COUNT`) se pintan
    como `ProjectCard` con datos reales.
  - Los slots restantes, hasta completar `SLOT_COUNT`, se pintan como
    `PlaceholderCard`: borde punteado, contenido atenuado, texto
    "Próximamente" — nunca contenido inventado o de relleno que parezca
    real.
  - Si en el futuro `projects.length > SLOT_COUNT`, se muestran todos los
    proyectos reales (sin cortar) y no se añaden placeholders.
- `components/ProjectCard.tsx` — título, descripción, tags, enlaces a
  repo/demo si existen.
- `components/PlaceholderCard.tsx` — versión vacía, sin props de
  contenido real.
- `components/Contact.tsx` — email (mailto) y enlaces a GitHub/LinkedIn
  si el usuario los proporciona; estático, sin formulario.

## Estilo visual

Minimalista/oscuro: fondo oscuro, tipografía limpia (fuente del sistema o
una sola fuente de Google Fonts), un único color de acento para enlaces y
elementos interactivos. Responsive con Tailwind (grid de proyectos pasa de
1 columna en móvil a 2-3 en desktop).

## Testing

No se escriben tests automatizados. Verificación manual con
`npm run dev` cubriendo:
- La grid muestra el número correcto de slots reales vs. placeholder con
  el array vacío y con al menos un proyecto de prueba.
- Responsive en móvil y desktop.
- Los enlaces de contacto y de proyecto abren correctamente.

## Despliegue

Repo nuevo en GitHub (cuenta personal `davidscrapi2018-ux`), importado en
Vercel bajo la cuenta personal. Cada push a `main` despliega
automáticamente, igual que en los otros proyectos del usuario.
