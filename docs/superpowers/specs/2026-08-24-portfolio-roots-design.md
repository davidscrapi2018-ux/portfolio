# Portfolio personal — diseño "raíces"

> Reemplaza por completo el diseño anterior (2026-08-18, grid de tarjetas
> simple). Ese diseño nunca llegó a implementarse — no hay scaffold en el
> repo — así que este documento es la única versión vigente.

## Objetivo

Sitio de una sola página para mostrar proyectos personales de David, con
una identidad visual distintiva: un fondo ilustrado por él mismo, con su
nombre en el centro conectado por raíces luminosas y animadas a cada
proyecto, mostrado dentro de una ventana con apariencia de Windows Media
Player (XP). El diseño se validó de forma iterativa con mockups HTML/CSS
reales (animaciones incluidas) antes de escribir este documento.

## Alcance

- Una sola página (`/`), sin scroll por secciones ancladas — todo el
  "lienzo" (fondo + nombre + raíces + tarjetas) vive en un único viewport
  compuesto, tipo escena.
- Sin backend, sin base de datos, sin CMS. Contenido 100% estático,
  generado en build time.
- Sin autenticación, sin formularios. El "contacto" es un panel que se
  abre al hacer click en el nombre, con enlaces (`mailto:`, GitHub,
  Vercel).
- Sin tests automatizados — verificación manual con `npm run dev`.

Fuera de alcance (explícitamente no se construye ahora):
- Páginas de detalle por proyecto — cada tarjeta enlaza directo a la URL
  real del proyecto (demo o repo), no a una página interna.
- Blog o sección de artículos.
- CMS o edición de contenido desde una UI.
- Comprimir/mejorar la imagen de fondo más allá del archivo que el
  usuario provea — si la ilustración se ve borrosa por baja resolución,
  es una limitación del archivo fuente, no algo que el código deba
  intentar arreglar.

## Stack

- Next.js (App Router) + TypeScript.
- Tailwind CSS para layout general; las piezas de la escena (raíces,
  ventana WMP, panel de contacto) usan CSS-in-component (styled via
  `globals.css` + clases utilitarias) porque dependen de animaciones
  `@keyframes` y SVG que no se benefician de Tailwind.
- Sin librería de componentes externa.
- Despliegue en Vercel, cuenta personal, repo nuevo en GitHub bajo la
  cuenta personal (`davidscrapi2018-ux`).

## Estructura de datos de proyectos

```ts
// data/projects.ts
export type Project = {
  title: string;
  url: string;          // demo o repo — a donde lleva la tarjeta al hacer click
  previewGradient: string; // CSS gradient de respaldo mientras no haya screenshot real
  screenshotUrl?: string;  // si se añade, sustituye al gradient dentro de la "pantalla"
};

export const projects: Project[] = [
  {
    title: "Mixy Blink",
    url: "https://mixy-blink.vercel.app",
    previewGradient: "linear-gradient(135deg,#3a2540,#8a4a6a)",
  },
];
```

```ts
// data/contact.ts
export const contact = {
  email: "davidscrapi2018@gmail.com",
  github: "https://github.com/davidscrapi2018-ux",
  vercel: "", // vacío hasta que David dé su URL de perfil/invitación de Vercel
};
```

## Geometría de la escena

Slots fijos: `SLOT_COUNT = 4`, dispuestos en 4 posiciones fijas alrededor
del nombre (arriba-derecha, arriba-izquierda, abajo-derecha,
abajo-izquierda), igual que en los mockups validados. Los primeros
`projects.length` slots (hasta 4) muestran un proyecto real; el resto
muestra una ventana "Próximamente" atenuada. Si en el futuro hay más de 4
proyectos reales, se muestran todos sin recortar (los slots extra se
añaden en las mismas 4 posiciones, alternando o apilando — decisión de
implementación cuando llegue el caso, no bloqueante para el MVP).

Coordenadas y proporciones (tomadas directamente de los mockups
aprobados, en un `viewBox="0 0 1000 700"`):
- Nodo central (nombre): `(500, 440)`.
- Raíz arriba-derecha: tramo grueso `M500,440 C 525,415 505,395 535,375 C 555,360 540,340 565,325`, tramo fino `M565,325 C 590,310 605,295 630,285 C 660,272 700,268 768,270`.
- Raíz arriba-izquierda: espejo horizontal de la anterior.
- Raíz abajo-derecha: `M500,440 C 525,465 505,485 535,505 C 555,520 540,540 565,555` + `M565,555 C 590,570 605,585 630,596 C 660,610 700,615 768,632`.
- Raíz abajo-izquierda: espejo horizontal de la anterior.
- Tarjetas WMP ancladas en `left: 73-76%, top: 26-28%` (arriba) y
  `left: 8-9%, top: 76-80%` (abajo), simétricas izquierda/derecha.

## Componentes

- `app/page.tsx` — compone la escena completa: `Scene`.
- `components/Scene.tsx` — contenedor `position: relative`,
  `aspect-ratio` fijo (16/9), fondo negro puro (`#030303`). Renderiza en
  orden: `BackgroundArt`, `RootsLayer`, `CenterName`, `ProjectWindow` ×
  `SLOT_COUNT`, `ContactPanel` (oculto hasta que se abre).
- `components/BackgroundArt.tsx` — `<img>` con la ilustración del
  usuario, `max-width` fijo (no se estira más allá de su resolución
  nativa), centrada, estática (sin animación — decisión explícita del
  usuario tras probar una versión animada).
- `components/RootsLayer.tsx` — un `<svg>` con los 8 `<path>` (4 raíces ×
  2 tramos grueso/fino), color azul pálido `#bfe0ff` con `drop-shadow`
  hacia `#6fa8dc`, cada tramo con su propia `animation-duration` y
  `animation-delay` (12 combinaciones distintas ya validadas en el mockup
  `angel-roots-v6/v8.html`) para que ninguno lata en sincronía con otro.
- `components/CenterName.tsx` — texto "David", mismo azul pálido con
  glow pulsante, `onClick` alterna la visibilidad de `ContactPanel`.
- `components/ProjectWindow.tsx` — recibe `project?: Project` (undefined
  = placeholder). Si hay proyecto: ventana estilo Windows Media Player XP
  (barra de título con nombre del proyecto + botones minimizar/maximizar/
  cerrar decorativos, barra de menú File/View/Play/Tools/Help decorativa,
  "pantalla" negra con `previewGradient`/`screenshotUrl`, barra de estado
  "Ready", barra de controles con botón de play y seek bar decorativos),
  envuelta en `<a href={project.url} target="_blank" rel="noreferrer">`.
  Si no hay proyecto: la misma ventana con clases `dim` (atenuada,
  escala de grises), pantalla con texto "Próximamente", estado "Sin
  conexión", sin `<a>` (no clicable).
- `components/ContactPanel.tsx` — panel/popover que aparece sobre el
  nombre al hacer click: enlace `mailto:` (siempre), enlace GitHub
  (siempre), enlace Vercel (solo si `contact.vercel` no está vacío).
  Cierra al hacer click fuera o en un botón de cerrar.

## Estilo visual

- Fondo de página: negro puro (`#030303`), igual dentro y fuera de la
  ilustración para que no se note el borde de la imagen.
- Color de acento único: azul pálido `#bfe0ff` → brillo pico `#eaf6ff`,
  con halo `#6fa8dc` vía `drop-shadow`/`text-shadow`. Se usa en raíces,
  nombre, y cromo de las ventanas WMP (que ya son azules por diseño
  Windows XP, así que combinan de forma natural).
- Tipografía del nombre: serif, tamaño grande, con el glow como único
  efecto (sin fondo ni borde).
- Responsive: la escena completa escala de forma fluida (unidades %
  dentro de un contenedor `aspect-ratio` fijo) para pantallas de
  escritorio y tablet. Por debajo de ~640px de ancho, donde el layout
  radial deja de ser legible, se sustituye por una lista vertical simple
  de las mismas ventanas WMP (sin fondo ilustrado ni raíces) — esto evita
  que el diseño se rompa en móvil sin inventar una segunda identidad
  visual.

## Testing

Sin tests automatizados. Verificación manual con `npm run dev`:
- Con `data/projects.ts` vacío: las 4 posiciones muestran ventanas
  "Próximamente" atenuadas, ninguna es clicable.
- Con 1 proyecto (Mixy Blink): esa posición muestra la ventana real y
  clicable hacia `mixy-blink.vercel.app`; las otras 3 siguen en
  "Próximamente".
- Las raíces laten con brillo/grosor variable, visiblemente
  desincronizadas entre sí.
- Click en "David" abre el panel de contacto con email y GitHub (y
  Vercel solo si `contact.vercel` tiene valor); click fuera lo cierra.
- Redimensionar por debajo de 640px de ancho: cambia a la lista vertical
  de ventanas WMP.

## Despliegue

Repo nuevo en GitHub (cuenta personal `davidscrapi2018-ux`), importado en
Vercel bajo la cuenta personal. Cada push a `main` despliega
automáticamente.

## Pendiente de datos (no bloqueante para construir)

- Imagen de fondo: se usa el archivo que el usuario ya proporcionó
  (716×403px). Si más adelante entrega el original en mayor resolución,
  basta con reemplazar el archivo en `public/`.
- `contact.vercel`: queda vacío hasta que David dé la URL; el enlace
  simplemente no se renderiza mientras tanto.
