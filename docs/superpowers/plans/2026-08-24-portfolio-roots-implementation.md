# Portfolio "Raíces" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the existing (never-shipped) simple-grid portfolio scaffold with the "raíces" design: a full-viewport dark scene with the user's own illustration as a static background, his name glowing at the center, four organic animated root-lines connecting the name to four fixed project slots, each slot rendered as a Windows-Media-Player-XP-style window (real project, clickable) or a dimmed placeholder ("Próximamente").

**Architecture:** Static Next.js (App Router) site, no backend/DB/CMS. A single client component (`Scene`) owns the open/closed state of the contact popover and composes five presentational pieces: `BackgroundArt`, `RootsLayer` (SVG), `CenterName`, `ProjectWindow` × 4, `ContactPanel`. All positioning is percentage-based absolute positioning inside `.scene`, so it scales to any viewport size; the roots SVG uses `preserveAspectRatio="none"` so its `viewBox` coordinates scale on the same per-axis basis as the percentage-positioned HTML elements, keeping root tips visually attached to their project window regardless of viewport aspect ratio. Design tokens and all `@keyframes` live once in `app/globals.css`.

**Tech Stack:** Next.js 16.3.1 (App Router) + React 19 + TypeScript, Tailwind CSS v4 for layout utilities, `next/font/google` (Fraunces) for the name, plain CSS custom properties + keyframes for the scene (SVG/animation-heavy, not a Tailwind fit).

**Spec:** `docs/superpowers/specs/2026-08-24-portfolio-roots-design.md`

**Repo:** This plan executes inside the existing worktree at
`C:\Users\david\Documents\Proyectos\portfolio\.claude\worktrees\portfolio-implementation`
(branch `worktree-portfolio-implementation`) — Next.js is already scaffolded
and `node_modules` already installed there from an earlier session that
implemented the now-superseded grid design. Do **not** re-run
`create-next-app`. All file paths below are relative to that worktree root.

## Global Constraints

- No backend, no database, no CMS, no auth, no server-side data fetching — everything is static/build-time.
- No automated test suite (per spec). Each task is verified with `npm run build` (type-check + lint) plus a described manual check against the dev server.
- Exactly `SLOT_COUNT = 4` project slots at fixed positions; real projects fill the first N slots, the rest render as dimmed placeholders. Placeholder windows must never contain invented project content — only the literal strings "Próximamente" (screen) and "Sin conexión" (status bar).
- Design tokens (defined once in `app/globals.css` under `:root`, referenced everywhere via `var(--token)` — never hard-coded elsewhere):
  - `--color-bg: #030303`
  - `--color-accent: #bfe0ff`
  - `--color-accent-bright: #eaf6ff`
  - `--color-accent-glow: #6fa8dc`
  - `--color-text: #e4e7ec`
  - `--color-muted: #8b93a7`
- Dark-only design — no light/dark toggle, no `prefers-color-scheme` branching.
- The background illustration is never upscaled or stretched beyond its native resolution (716×403) — it renders at a fixed `max-width`, not `object-fit: cover` across the full viewport.
- Import alias `@/*` maps to the project root (already configured in the existing scaffold).
- Below a 640px viewport width, the radial scene (background art + roots + absolutely-positioned windows) is replaced by a plain vertical stack of the same `ProjectWindow` components — the radial layout is not usable on a narrow phone screen.

---

## File Structure

- `app/layout.tsx` — trims font loading down to Fraunces only (the new design has no body copy that needs Work Sans / IBM Plex Mono), updates metadata.
- `app/globals.css` — replaces old tokens with the new palette, adds every `@keyframes` used by the scene, adds the `.scene` responsive rule.
- `app/page.tsx` — renders `<Scene />` only.
- `data/projects.ts` — new `Project` type (`title`, `url`, `previewGradient`, optional `screenshotUrl`) + `projects` array seeded with Mixy Blink.
- `data/contact.ts` — `contact` object (`email`, `github`, `vercel`).
- `public/background-art.jpg` — the user's illustration, copied in as-is (716×403, native resolution).
- `components/Scene.tsx` — client component; owns contact-popover state; composes everything else.
- `components/BackgroundArt.tsx` — the contained, non-stretched illustration.
- `components/RootsLayer.tsx` — the SVG with the 8 root-line paths and their pulse animations.
- `components/CenterName.tsx` — the glowing clickable "David".
- `components/ContactPanel.tsx` — the popover with email/GitHub/Vercel links.
- `components/ProjectWindow.tsx` — the WMP-style window, real or placeholder.
- Deleted: `components/Hero.tsx`, `components/ProjectsGrid.tsx`, `components/ProjectCard.tsx`, `components/PlaceholderCard.tsx`, `components/Contact.tsx` (old grid design, fully superseded — nothing in the new design reuses them).

---

### Task 1: Remove the old design's files and seed the new data files

**Files:**
- Delete: `components/Hero.tsx`, `components/ProjectsGrid.tsx`, `components/ProjectCard.tsx`, `components/PlaceholderCard.tsx`, `components/Contact.tsx`
- Modify: `data/projects.ts`
- Create: `data/contact.ts`
- Create: `public/background-art.jpg`

**Interfaces:**
- Consumes: nothing.
- Produces: `Project` type and `projects: Project[]` from `@/data/projects`, `contact` object from `@/data/contact` — both consumed by every later task.

- [ ] **Step 1: Delete the old grid-design components**

```bash
rm components/Hero.tsx components/ProjectsGrid.tsx components/ProjectCard.tsx components/PlaceholderCard.tsx components/Contact.tsx
```

- [ ] **Step 2: Replace `data/projects.ts`**

```ts
export type Project = {
  title: string;
  url: string;
  previewGradient: string;
  screenshotUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Mixy Blink",
    url: "https://mixy-blink.vercel.app",
    previewGradient: "linear-gradient(135deg,#3a2540,#8a4a6a)",
  },
];
```

- [ ] **Step 3: Create `data/contact.ts`**

```ts
export const contact = {
  email: "davidscrapi2018@gmail.com",
  github: "https://github.com/davidscrapi2018-ux",
  vercel: "",
};
```

- [ ] **Step 4: Copy the background illustration into `public/`**

```bash
cp "C:/Users/david/Downloads/f48cae88624e99d04b09d6c51600d000.jpg" public/background-art.jpg
```

- [ ] **Step 5: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors (the deleted components are not imported anywhere yet — `app/page.tsx` still references them, so this step will actually fail until Task 7 rewrites `app/page.tsx`; skip the compile check for this task and instead confirm the five files are gone and the two data files/image exist).

Run: `ls components data public/background-art.jpg`
Expected: `components/` no longer lists the five deleted files, `data/` lists `projects.ts` and `contact.ts`, `public/background-art.jpg` exists.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: remove old grid components, seed roots-design data files"
```

---

### Task 2: Design tokens, keyframes, and trimmed fonts

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: nothing.
- Produces: CSS custom properties and every `@keyframes` name used by later tasks (`pulseNear`, `pulseFar`, `nameGlow`, `wmpDim`), plus the `.scene` / `.scene-mobile-stack` responsive rule, available globally.

- [ ] **Step 1: Replace `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "David — Portfolio",
  description: "Proyectos personales de David.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={fraunces.variable}>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Replace `app/globals.css`**

```css
@import "tailwindcss";

:root {
  --color-bg: #030303;
  --color-accent: #bfe0ff;
  --color-accent-bright: #eaf6ff;
  --color-accent-glow: #6fa8dc;
  --color-text: #e4e7ec;
  --color-muted: #8b93a7;
}

* {
  box-sizing: border-box;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: system-ui, sans-serif;
}

a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: 2px;
}

/* --- Scene layout --- */

.scene {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: var(--color-bg);
  overflow: hidden;
}

@media (max-width: 639px) {
  .scene {
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    padding: 3rem 1rem;
  }
  .scene .background-art,
  .scene .roots-layer {
    display: none;
  }
  .scene .center-name {
    position: static;
    transform: none;
  }
  .scene .project-window {
    position: static;
    width: 100%;
    max-width: 320px;
  }
}

/* --- Root pulse animations --- */

@keyframes pulseNear {
  0%,
  100% {
    stroke-width: 2.6;
    opacity: 0.6;
  }
  50% {
    stroke-width: 4.4;
    opacity: 1;
    filter: drop-shadow(0 0 6px var(--color-accent-bright))
      drop-shadow(0 0 14px var(--color-accent-glow));
  }
}

@keyframes pulseFar {
  0%,
  100% {
    stroke-width: 1;
    opacity: 0.5;
  }
  50% {
    stroke-width: 1.9;
    opacity: 1;
    filter: drop-shadow(0 0 3px var(--color-accent-bright))
      drop-shadow(0 0 8px var(--color-accent-glow));
  }
}

@keyframes nameGlow {
  0%,
  100% {
    text-shadow:
      0 0 6px var(--color-accent-bright),
      0 0 14px var(--color-accent-glow);
  }
  50% {
    text-shadow:
      0 0 14px var(--color-accent-bright),
      0 0 34px var(--color-accent-glow);
  }
}

/* Dims a real WMP window's chrome into the disconnected "Próximamente" look */
@keyframes wmpDim {
  0%,
  100% {
    opacity: 0.5;
  }
  50% {
    opacity: 0.65;
  }
}
```

- [ ] **Step 3: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors related to `layout.tsx` or `globals.css` (unrelated errors from the still-broken `app/page.tsx` import of deleted components are expected until Task 7 — ignore those for this task).

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx app/globals.css
git commit -m "feat: add roots-design tokens, keyframes, and trimmed fonts"
```

---

### Task 3: BackgroundArt component

**Files:**
- Create: `components/BackgroundArt.tsx`

**Interfaces:**
- Consumes: `public/background-art.jpg` (Task 1).
- Produces: `BackgroundArt()`, consumed by `Scene` (Task 7).

- [ ] **Step 1: Create `components/BackgroundArt.tsx`**

```tsx
export function BackgroundArt() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="background-art"
      src="/background-art.jpg"
      alt=""
      style={{
        position: "absolute",
        left: "50%",
        top: "48%",
        transform: "translate(-50%, -50%)",
        maxWidth: "720px",
        width: "55%",
        height: "auto",
        display: "block",
      }}
    />
  );
}
```

`alt=""` is deliberate: this image is decorative background art, not content — a screen reader should skip it, not read a description of the drawing.

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no new errors introduced by this file.

- [ ] **Step 3: Commit**

```bash
git add components/BackgroundArt.tsx
git commit -m "feat: add static background art component"
```

---

### Task 4: RootsLayer component

**Files:**
- Create: `components/RootsLayer.tsx`

**Interfaces:**
- Consumes: `pulseNear` / `pulseFar` keyframes (Task 2).
- Produces: `RootsLayer()`, consumed by `Scene` (Task 7).

- [ ] **Step 1: Create `components/RootsLayer.tsx`**

```tsx
const NEAR: React.CSSProperties = {
  fill: "none",
  stroke: "var(--color-accent)",
  strokeLinecap: "round",
  strokeWidth: 3,
  filter:
    "drop-shadow(0 0 2px var(--color-accent)) drop-shadow(0 0 5px var(--color-accent-glow))",
  animationName: "pulseNear",
  animationTimingFunction: "ease-in-out",
  animationIterationCount: "infinite",
};

const FAR: React.CSSProperties = {
  fill: "none",
  stroke: "var(--color-accent)",
  strokeLinecap: "round",
  strokeWidth: 1.2,
  filter:
    "drop-shadow(0 0 1px var(--color-accent)) drop-shadow(0 0 3px var(--color-accent-glow))",
  animationName: "pulseFar",
  animationTimingFunction: "ease-in-out",
  animationIterationCount: "infinite",
};

// Each of the 8 segments gets its own duration + delay so no two roots
// ever pulse in sync (validated against the approved mockup).
const TIMING = [
  { animationDuration: "3.1s", animationDelay: "0.0s" },
  { animationDuration: "3.6s", animationDelay: "0.4s" },
  { animationDuration: "2.8s", animationDelay: "0.8s" },
  { animationDuration: "4.0s", animationDelay: "1.2s" },
  { animationDuration: "3.3s", animationDelay: "1.6s" },
  { animationDuration: "2.6s", animationDelay: "2.0s" },
  { animationDuration: "3.8s", animationDelay: "2.4s" },
  { animationDuration: "3.0s", animationDelay: "2.8s" },
];

const SEGMENTS = [
  { style: NEAR, d: "M500,440 C 525,415 505,395 535,375 C 555,360 540,340 565,325" },
  { style: FAR, d: "M565,325 C 590,310 605,295 630,285 C 660,272 700,268 768,270" },
  { style: NEAR, d: "M500,440 C 475,415 495,395 465,375 C 445,360 460,340 435,325" },
  { style: FAR, d: "M435,325 C 410,310 395,295 370,285 C 340,272 300,268 232,270" },
  { style: NEAR, d: "M500,440 C 525,465 505,485 535,505 C 555,520 540,540 565,555" },
  { style: FAR, d: "M565,555 C 590,570 605,585 630,596 C 660,610 700,615 768,632" },
  { style: NEAR, d: "M500,440 C 475,465 495,485 465,505 C 445,520 460,540 435,555" },
  { style: FAR, d: "M435,555 C 410,570 395,585 370,596 C 340,610 300,615 232,632" },
];

export function RootsLayer() {
  return (
    <svg
      className="roots-layer"
      viewBox="0 0 1000 700"
      preserveAspectRatio="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {SEGMENTS.map((segment, i) => (
        <path
          key={i}
          d={segment.d}
          style={{ ...segment.style, ...TIMING[i] }}
        />
      ))}
    </svg>
  );
}
```

`preserveAspectRatio="none"` is required: without it, the SVG's `1000×700` viewBox letterboxes inside a full-viewport container instead of stretching per-axis, and the root tips drift away from the percentage-positioned `ProjectWindow` elements they're supposed to touch.

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no new errors introduced by this file.

- [ ] **Step 3: Commit**

```bash
git add components/RootsLayer.tsx
git commit -m "feat: add animated roots SVG layer"
```

---

### Task 5: CenterName and ContactPanel components

**Files:**
- Create: `components/CenterName.tsx`
- Create: `components/ContactPanel.tsx`

**Interfaces:**
- Consumes: `contact` from `@/data/contact` (Task 1), `nameGlow` keyframe (Task 2).
- Produces: `CenterName({ onClick }: { onClick: () => void })` and `ContactPanel({ open, onClose }: { open: boolean; onClose: () => void })`, both consumed by `Scene` (Task 7).

- [ ] **Step 1: Create `components/CenterName.tsx`**

```tsx
export function CenterName({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="center-name"
      style={{
        position: "absolute",
        left: "50%",
        top: "63%",
        transform: "translate(-50%, -50%)",
        background: "none",
        border: "none",
        cursor: "pointer",
        color: "var(--color-accent-bright)",
        fontFamily: "var(--font-display), serif",
        fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
        animation: "nameGlow 3.4s ease-in-out infinite",
        zIndex: 2,
      }}
    >
      David
    </button>
  );
}
```

- [ ] **Step 2: Create `components/ContactPanel.tsx`**

```tsx
import { contact } from "@/data/contact";

export function ContactPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <>
      <div
        onClick={onClose}
        style={{ position: "absolute", inset: 0, zIndex: 3 }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "75%",
          transform: "translateX(-50%)",
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          padding: "1rem 1.5rem",
          borderRadius: "8px",
          border: "1px solid var(--color-accent-glow)",
          background: "rgba(3, 7, 14, 0.92)",
          boxShadow: "0 0 20px var(--color-accent-glow)",
        }}
      >
        <a href={`mailto:${contact.email}`} style={{ color: "var(--color-accent)" }}>
          {contact.email}
        </a>
        <a
          href={contact.github}
          target="_blank"
          rel="noreferrer"
          style={{ color: "var(--color-accent)" }}
        >
          GitHub
        </a>
        {contact.vercel && (
          <a
            href={contact.vercel}
            target="_blank"
            rel="noreferrer"
            style={{ color: "var(--color-accent)" }}
          >
            Vercel
          </a>
        )}
      </div>
    </>
  );
}
```

The full-screen `onClick={onClose}` div is the "click outside to close" mechanism — it sits behind the panel (`zIndex: 3` vs. the panel's `4`) and in front of everything else, so a click anywhere except the panel itself closes it.

- [ ] **Step 3: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no new errors introduced by these two files.

- [ ] **Step 4: Commit**

```bash
git add components/CenterName.tsx components/ContactPanel.tsx
git commit -m "feat: add clickable center name and contact popover"
```

---

### Task 6: ProjectWindow component (WMP-style)

**Files:**
- Create: `components/ProjectWindow.tsx`

**Interfaces:**
- Consumes: `Project` type from `@/data/projects` (Task 1), `wmpDim` keyframe (Task 2).
- Produces: `ProjectWindow({ project, style }: { project?: Project; style: React.CSSProperties })`, consumed by `Scene` (Task 7).

- [ ] **Step 1: Create `components/ProjectWindow.tsx`**

```tsx
import type { Project } from "@/data/projects";

const chromeStyle: React.CSSProperties = {
  position: "absolute",
  width: "16%",
  minWidth: "170px",
  fontFamily: '"Segoe UI", Tahoma, sans-serif',
  borderRadius: "4px 4px 2px 2px",
  overflow: "hidden",
  boxShadow: "0 3px 10px rgba(0,0,0,.6)",
  border: "1px solid #0a3fa0",
  textDecoration: "none",
  display: "block",
};

function TitleBar({ label, dim }: { label: string; dim: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "2px 3px",
        background: dim
          ? "linear-gradient(180deg,#6b7686 0%, #3c4552 55%, #232a33 100%)"
          : "linear-gradient(180deg,#5ea1ee 0%, #1c5bc9 55%, #0a3fa0 100%)",
        color: "#fff",
        fontSize: "11px",
        fontWeight: 600,
      }}
    >
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: "3px",
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis",
        }}
      >
        <span
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            flex: "none",
            background: dim
              ? "radial-gradient(circle at 35% 35%, #ccc, #6b7686 55%, #232a33)"
              : "radial-gradient(circle at 35% 35%, #fff, #5ea1ee 55%, #0a3fa0)",
          }}
        />
        {label}
      </span>
      <span style={{ display: "flex", gap: "2px", flex: "none" }}>
        <span style={btnStyle}>_</span>
        <span style={btnStyle}>□</span>
        <span style={{ ...btnStyle, background: "linear-gradient(#f7a8a8,#d43b3b)", borderColor: "#8a1f1f", color: "#fff" }}>
          ×
        </span>
      </span>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  width: "13px",
  height: "11px",
  background: "linear-gradient(#eaf2fb,#9fc0ea)",
  border: "1px solid #1c5bc9",
  borderRadius: "2px",
  fontSize: "8px",
  lineHeight: "11px",
  textAlign: "center",
  color: "#08306b",
};

function MenuBar() {
  return (
    <div
      style={{
        display: "flex",
        gap: "6px",
        padding: "1px 4px",
        background: "#f3f6fb",
        fontSize: "9px",
        color: "#333",
        borderBottom: "1px solid #b9c9e0",
      }}
    >
      <span>File</span>
      <span>View</span>
      <span>Play</span>
      <span>Tools</span>
      <span>Help</span>
    </div>
  );
}

export function ProjectWindow({
  project,
  style,
}: {
  project?: Project;
  style: React.CSSProperties;
}) {
  const dim = !project;
  const wrapperStyle: React.CSSProperties = {
    ...chromeStyle,
    ...style,
    animation: dim ? "wmpDim 3s ease-in-out infinite" : undefined,
    filter: dim ? "grayscale(0.6)" : undefined,
  };

  const inner = (
    <>
      <TitleBar label={project?.title ?? "Próximamente"} dim={dim} />
      <MenuBar />
      <div
        style={{
          background: project ? project.previewGradient : "#000",
          aspectRatio: "4 / 3",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-accent-bright)",
          fontSize: "10px",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {project ? project.title : "Próximamente"}
      </div>
      <div
        style={{
          padding: "2px 4px",
          fontSize: "9px",
          color: "#333",
          background: "#f3f6fb",
          borderTop: "1px solid #b9c9e0",
        }}
      >
        {project ? "Ready" : "Sin conexión"}
      </div>
      <div
        style={{
          background: "linear-gradient(180deg,#dce8fa,#a9c3e8)",
          padding: "3px 4px",
          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <span
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            flex: "none",
            background: "radial-gradient(circle at 35% 35%, #fff, #5ea1ee 60%, #1c5bc9)",
          }}
        />
        <span style={{ flex: 1, height: "4px", background: "#89b84a", borderRadius: "2px" }} />
      </div>
    </>
  );

  if (project) {
    return (
      <a
        className="project-window"
        href={project.url}
        target="_blank"
        rel="noreferrer"
        style={wrapperStyle}
      >
        {inner}
      </a>
    );
  }

  return (
    <div className="project-window" style={wrapperStyle}>
      {inner}
    </div>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no new errors introduced by this file.

- [ ] **Step 3: Commit**

```bash
git add components/ProjectWindow.tsx
git commit -m "feat: add Windows-Media-Player-styled project window component"
```

---

### Task 7: Compose the Scene, wire up slots, and rewrite the homepage

**Files:**
- Create: `components/Scene.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `BackgroundArt` (Task 3), `RootsLayer` (Task 4), `CenterName` + `ContactPanel` (Task 5), `ProjectWindow` (Task 6), `projects` from `@/data/projects` (Task 1).
- Produces: the complete rendered page at `/`.

- [ ] **Step 1: Create `components/Scene.tsx`**

```tsx
"use client";

import { useState } from "react";
import { BackgroundArt } from "@/components/BackgroundArt";
import { RootsLayer } from "@/components/RootsLayer";
import { CenterName } from "@/components/CenterName";
import { ContactPanel } from "@/components/ContactPanel";
import { ProjectWindow } from "@/components/ProjectWindow";
import { projects } from "@/data/projects";

const SLOT_COUNT = 4;

const SLOT_POSITIONS: React.CSSProperties[] = [
  { left: "73%", top: "26%" },
  { left: "8%", top: "26%" },
  { left: "73%", top: "76%" },
  { left: "8%", top: "76%" },
];

export function Scene() {
  const [contactOpen, setContactOpen] = useState(false);

  const slots = Array.from({ length: SLOT_COUNT }, (_, i) => projects[i]);

  return (
    <div className="scene">
      <BackgroundArt />
      <RootsLayer />
      <CenterName onClick={() => setContactOpen((v) => !v)} />
      {slots.map((project, i) => (
        <ProjectWindow key={project?.title ?? `placeholder-${i}`} project={project} style={SLOT_POSITIONS[i]} />
      ))}
      <ContactPanel open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
```

- [ ] **Step 2: Replace `app/page.tsx`**

```tsx
import { Scene } from "@/components/Scene";

export default function Home() {
  return <Scene />;
}
```

- [ ] **Step 3: Full build check**

Run: `npm run build`
Expected: no TypeScript/ESLint errors, build succeeds.

- [ ] **Step 4: Manual QA pass**

Run: `npm run dev`, open `http://localhost:3000`, and check every item from the spec's Testing section:
- The background illustration renders centered, at its native size (not stretched/blurry), with no visible edge against the page background.
- "David" appears centered, glowing, with a pulse (brightness/thickness cycling every few seconds).
- 4 root lines are visible, each independently pulsing (no two brighten in sync) — visually inspect for ~10 seconds.
- Root tips reach and appear to disappear under the edge of their project window (no visible gap).
- The top-right and top-left windows show "Mixy Blink" (first slot) and a dimmed "Próximamente" (remaining 3 slots, since `projects` only has one entry).
- Clicking the "Mixy Blink" window opens `https://mixy-blink.vercel.app` in a new tab.
- Clicking "David" opens the contact panel with the email and GitHub links (no Vercel link, since `contact.vercel` is empty); clicking anywhere outside the panel closes it.
- Resize the browser below 640px width: background art and roots disappear, "David" and the four windows stack vertically and stay readable.

Stop the dev server once confirmed.

- [ ] **Step 5: Commit**

```bash
git add components/Scene.tsx app/page.tsx
git commit -m "feat: compose the roots scene into the homepage"
```

---

### Task 8: Publish to GitHub and deploy to Vercel

**Files:** none (infrastructure only).

**Interfaces:**
- Consumes: the completed app from Tasks 1–7.
- Produces: a public GitHub repo under the personal account and a live Vercel deployment.

- [ ] **Step 1: Merge the worktree branch back into the main repo**

This plan was executed inside the `worktree-portfolio-implementation` branch. Before publishing, merge it into the main repo's `master` branch (run from `C:\Users\david\Documents\Proyectos\portfolio`, **not** the worktree):

```bash
git merge worktree-portfolio-implementation --no-ff -m "merge: integrate roots-design portfolio implementation"
```

Expected: a single conflict on `.gitignore` — both branches independently created this file (it didn't exist in their common ancestor) with different content. Resolve by keeping the union of both: the worktree branch's `create-next-app` defaults (`/node_modules`, `/.next/`, `.vercel`, `*.tsbuildinfo`, etc.) plus `master`'s `.superpowers/` and `.claude/worktrees/` entries. After editing the file:

```bash
git add .gitignore
git commit
```

No other conflicts are expected — `master` only touched `docs/` and `.gitignore`, the worktree branch only touched app code.

- [ ] **Step 2: Create the GitHub repo under the personal account and push**

Confirm the active `gh` account is the personal one first:

```bash
gh auth status
```

Expected: `davidscrapi2018-ux` shows `Active account: true`. If it doesn't, run `gh auth switch --user davidscrapi2018-ux` first.

Then create and push:

```bash
gh repo create portfolio --public --source=. --remote=origin --push
```

Expected: command prints the new repo URL (`https://github.com/davidscrapi2018-ux/portfolio`) and pushes `master`.

- [ ] **Step 3: Deploy to Vercel (personal account) — manual/interactive step**

This step requires an interactive login/account-selection prompt, so run it yourself in a terminal rather than through an automated agent:

```bash
npx vercel link
npx vercel --prod
```

When prompted, select your personal Vercel account/scope (not the `talvendigital` team). Confirm the printed production URL loads the site correctly, including the background image (large binary files sometimes need `git lfs` — if the deploy fails on the image, check the Vercel build log first).

- [ ] **Step 4: Record the deployment**

No code changes — nothing to commit for this step. Confirm `git log --oneline` shows the merge commit and `git status` is clean.
