# Portfolio Personal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page Next.js portfolio site with a fixed-size project grid that shows real projects when available and tasteful "Próximamente" placeholders otherwise, ready to deploy under David's personal GitHub/Vercel accounts.

**Architecture:** Static Next.js (App Router) site, no backend/DB/CMS. Projects live in a single typed data array (`data/projects.ts`). A `ProjectsGrid` component always renders a fixed number of slots, filling unused ones with placeholder cards. Dark, minimalist visual identity driven by CSS custom properties defined once in `app/globals.css`.

**Tech Stack:** Next.js (App Router) + TypeScript + Tailwind CSS, `next/font/google` for typography, deployed on Vercel.

**Spec:** `docs/superpowers/specs/2026-08-18-portfolio-design.md`

## Global Constraints

- No backend, no database, no CMS, no auth, no server-side data fetching — everything is static/build-time.
- No automated test suite (per spec). Each task is verified with `npm run build` (type-check) plus a described manual check against the dev server — this replaces the write-test/run-test steps elsewhere in this plan format.
- `ProjectsGrid` always renders `SLOT_COUNT = 6` slots minimum; real projects beyond that count are never truncated, only placeholders are capped.
- Placeholder cards must never contain invented project content — only the literal state "Próximamente".
- Design tokens (exact values, defined once in `app/globals.css` under `:root`, referenced everywhere else via `var(--token)` — never hard-coded elsewhere):
  - `--color-bg: #0b0e14`
  - `--color-surface: #141824`
  - `--color-border: #232838`
  - `--color-text: #e4e7ec`
  - `--color-muted: #8b93a7`
  - `--color-accent: #e8a33d`
- Typography (loaded via `next/font/google` in `app/layout.tsx`, exposed as CSS variables, referenced via `var(--font-display)` / `var(--font-body)` / `var(--font-mono)`):
  - Display (headings): Fraunces, weights 400/600
  - Body: Work Sans, weights 400/500
  - Labels/tags/eyebrows: IBM Plex Mono, weights 400/500
- Dark-only design — no light/dark toggle, no `prefers-color-scheme` branching (this is a fixed aesthetic choice, not a themeable page).
- Import alias `@/*` maps to the project root (set by `create-next-app --import-alias "@/*" --no-src-dir`).
- Repo root is `C:\Users\david\Documents\Proyectos\portfolio` (git already initialized, spec already committed).

---

## File Structure

- `app/layout.tsx` — root layout: loads the three Google Fonts, sets metadata, applies font CSS variables to `<body>`.
- `app/globals.css` — Tailwind import + all design tokens (`:root`) + base `body` styling.
- `app/page.tsx` — composes `Hero`, `ProjectsGrid`, `Contact` in order.
- `data/projects.ts` — `Project` type + `projects: Project[]` array (empty until real projects are added).
- `components/Hero.tsx` — intro section (name + tagline).
- `components/ProjectsGrid.tsx` — fixed-slot grid logic, imports `projects` and renders `ProjectCard`/`PlaceholderCard`.
- `components/ProjectCard.tsx` — renders one real project.
- `components/PlaceholderCard.tsx` — renders one empty "Próximamente" slot.
- `components/Contact.tsx` — email + GitHub link.

---

### Task 1: Scaffold the Next.js project

**Files:**
- Create: entire Next.js scaffold (`package.json`, `tsconfig.json`, `next.config.ts`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `public/*`, etc.) via `create-next-app`.

**Interfaces:**
- Consumes: nothing (first task).
- Produces: a working Next.js app skeleton that later tasks modify. Import alias `@/*` → project root.

- [ ] **Step 1: Run create-next-app in the existing repo**

The repo already exists with a `.git` folder and `docs/`. Run from `C:\Users\david\Documents\Proyectos\portfolio`:

```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*" --eslint --yes
```

Answer/skip any remaining prompts by accepting the defaults (Turbopack default is fine either way — it's not relevant to this plan).

- [ ] **Step 2: Verify the scaffold builds and runs**

Run: `npm run build`
Expected: build completes with no TypeScript/ESLint errors.

Run: `npm run dev`, open `http://localhost:3000`
Expected: the default Next.js starter page loads. Stop the dev server (Ctrl+C) once confirmed.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js portfolio project"
```

---

### Task 2: Design tokens, fonts, and global styles

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: scaffold from Task 1.
- Produces: CSS custom properties (`--color-bg`, `--color-surface`, `--color-border`, `--color-text`, `--color-muted`, `--color-accent`) and font variables (`--font-display`, `--font-body`, `--font-mono`) available to every component built in later tasks.

- [ ] **Step 1: Replace `app/layout.tsx` with font setup and metadata**

```tsx
import type { Metadata } from "next";
import { Fraunces, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600"],
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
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
      <body
        className={`${fraunces.variable} ${workSans.variable} ${plexMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Replace `app/globals.css`**

Open the file. Keep the first line if it is `@import "tailwindcss";` (Tailwind v4). If instead the file starts with `@tailwind base;` / `@tailwind components;` / `@tailwind utilities;` (Tailwind v3), keep those three lines instead. Delete everything else in the file and append:

```css
:root {
  --color-bg: #0b0e14;
  --color-surface: #141824;
  --color-border: #232838;
  --color-text: #e4e7ec;
  --color-muted: #8b93a7;
  --color-accent: #e8a33d;
}

* {
  box-sizing: border-box;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body), system-ui, sans-serif;
}
```

- [ ] **Step 3: Verify build and visual base**

Run: `npm run build`
Expected: no errors.

Run: `npm run dev`, open `http://localhost:3000`.
Expected: page background is near-black (`#0b0e14`), default Next.js boilerplate content (still present from scaffold) renders in a light sans-serif body font. Stop the dev server.

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx app/globals.css
git commit -m "feat: add design tokens and typography"
```

---

### Task 3: Project data model

**Files:**
- Create: `data/projects.ts`

**Interfaces:**
- Consumes: nothing.
- Produces: `Project` type (`{ title: string; description: string; tags: string[]; repoUrl?: string; demoUrl?: string }`) and `projects: Project[]` (starts empty), imported by `ProjectsGrid` and `ProjectCard` in later tasks.

- [ ] **Step 1: Create `data/projects.ts`**

```ts
export type Project = {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [];
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add data/projects.ts
git commit -m "feat: add project data model"
```

---

### Task 4: PlaceholderCard and ProjectCard components

**Files:**
- Create: `components/PlaceholderCard.tsx`
- Create: `components/ProjectCard.tsx`

**Interfaces:**
- Consumes: `Project` type from `@/data/projects` (Task 3).
- Produces: `PlaceholderCard()` and `ProjectCard({ project }: { project: Project })`, both consumed by `ProjectsGrid` (Task 5).

- [ ] **Step 1: Create `components/PlaceholderCard.tsx`**

```tsx
export function PlaceholderCard() {
  return (
    <div className="flex h-full min-h-[180px] flex-col items-start justify-center gap-2 rounded-md border border-dashed border-[var(--color-border)] p-6 text-[var(--color-muted)]">
      <span
        className="text-xs uppercase tracking-widest"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        Próximamente
      </span>
      <p className="text-sm">Un nuevo proyecto llegará a este espacio.</p>
    </div>
  );
}
```

- [ ] **Step 2: Create `components/ProjectCard.tsx`**

```tsx
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
      <div className="flex flex-col gap-2">
        <h3
          className="text-xl text-[var(--color-text)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--color-muted)]">
          {project.description}
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {project.tags.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-[var(--color-border)] px-2 py-1 text-xs uppercase tracking-wide text-[var(--color-muted)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        <div className="flex gap-4 text-sm">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-accent)] underline-offset-4 hover:underline"
            >
              Código
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-accent)] underline-offset-4 hover:underline"
            >
              Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add components/PlaceholderCard.tsx components/ProjectCard.tsx
git commit -m "feat: add project and placeholder card components"
```

---

### Task 5: ProjectsGrid component

**Files:**
- Create: `components/ProjectsGrid.tsx`

**Interfaces:**
- Consumes: `projects` from `@/data/projects` (Task 3), `ProjectCard` and `PlaceholderCard` (Task 4).
- Produces: `ProjectsGrid()`, consumed by `app/page.tsx` (Task 8). Anchor id `proyectos`.

- [ ] **Step 1: Create `components/ProjectsGrid.tsx`**

```tsx
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { PlaceholderCard } from "@/components/PlaceholderCard";

const SLOT_COUNT = 6;

export function ProjectsGrid() {
  const placeholderCount = Math.max(SLOT_COUNT - projects.length, 0);

  return (
    <section id="proyectos" className="flex flex-col gap-8 py-20">
      <h2
        className="text-3xl text-[var(--color-text)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Proyectos
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
        {Array.from({ length: placeholderCount }).map((_, i) => (
          <PlaceholderCard key={`placeholder-${i}`} />
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify slot logic manually**

Temporarily add one test object to the `projects` array in `data/projects.ts` (e.g. `{ title: "Test", description: "Test project.", tags: ["Next.js"] }`), run `npm run dev`, open `http://localhost:3000`, and confirm the grid shows 1 real card + 5 placeholder cards. Then remove the test object again (the array must stay empty — this is a manual check, not a permanent change).

- [ ] **Step 3: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add components/ProjectsGrid.tsx
git commit -m "feat: add fixed-slot projects grid"
```

---

### Task 6: Hero component

**Files:**
- Create: `components/Hero.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: `Hero()`, consumed by `app/page.tsx` (Task 8). Anchor id `inicio`.

- [ ] **Step 1: Create `components/Hero.tsx`**

```tsx
export function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-[70vh] flex-col justify-center gap-4 py-20"
    >
      <span
        className="text-sm uppercase tracking-widest text-[var(--color-accent)]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        Portfolio
      </span>
      <h1
        className="text-5xl text-[var(--color-text)] sm:text-6xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        David
      </h1>
      <p className="max-w-[65ch] text-lg leading-relaxed text-[var(--color-muted)]">
        Construyo aplicaciones web y herramientas a medida, de extremo a
        extremo: desde la idea hasta el despliegue.
      </p>
    </section>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/Hero.tsx
git commit -m "feat: add hero section"
```

---

### Task 7: Contact component

**Files:**
- Create: `components/Contact.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: `Contact()`, consumed by `app/page.tsx` (Task 8). Anchor id `contacto`.

- [ ] **Step 1: Create `components/Contact.tsx`**

```tsx
export function Contact() {
  return (
    <section
      id="contacto"
      className="flex flex-col gap-4 border-t border-[var(--color-border)] py-20"
    >
      <h2
        className="text-3xl text-[var(--color-text)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Contacto
      </h2>
      <p className="max-w-[65ch] text-[var(--color-muted)]">
        ¿Tienes un proyecto en mente? Escríbeme.
      </p>
      <div className="flex flex-wrap gap-6 text-sm">
        <a
          href="mailto:davidscrapi2018@gmail.com"
          className="text-[var(--color-accent)] underline-offset-4 hover:underline"
        >
          davidscrapi2018@gmail.com
        </a>
        <a
          href="https://github.com/davidscrapi2018-ux"
          target="_blank"
          rel="noreferrer"
          className="text-[var(--color-accent)] underline-offset-4 hover:underline"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/Contact.tsx
git commit -m "feat: add contact section"
```

---

### Task 8: Compose the homepage and final visual QA

**Files:**
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `Hero` (Task 6), `ProjectsGrid` (Task 5), `Contact` (Task 7).
- Produces: the complete rendered page at `/`.

- [ ] **Step 1: Replace `app/page.tsx`**

```tsx
import { Hero } from "@/components/Hero";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col px-6">
      <Hero />
      <ProjectsGrid />
      <Contact />
    </main>
  );
}
```

- [ ] **Step 2: Full build check**

Run: `npm run build`
Expected: no TypeScript/ESLint errors, build succeeds.

- [ ] **Step 3: Manual QA pass**

Run: `npm run dev`, open `http://localhost:3000`, and check:
- Hero, "Proyectos" (6 placeholder cards, since `data/projects.ts` is empty), and "Contacto" sections all render in order.
- Resize the browser to a narrow mobile width: the projects grid collapses to 1 column, text stays readable, nothing overflows horizontally.
- Resize back to desktop width: the grid shows 3 columns.
- Click the email link: it opens a mail client draft to `davidscrapi2018@gmail.com`.
- Click the GitHub link: it opens `https://github.com/davidscrapi2018-ux` in a new tab.

Stop the dev server once confirmed.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx
git commit -m "feat: compose homepage from hero, projects grid, and contact"
```

---

### Task 9: Publish to GitHub and deploy to Vercel

**Files:** none (infrastructure only).

**Interfaces:**
- Consumes: the completed app from Tasks 1–8.
- Produces: a public GitHub repo under the personal account and a live Vercel deployment.

- [ ] **Step 1: Create the GitHub repo under the personal account and push**

Confirm the active `gh` account is the personal one first:

```bash
gh auth status
```

Expected: `davidscrapi2018-ux` shows `Active account: true`. If it doesn't, run `gh auth switch --user davidscrapi2018-ux` first.

Then create and push:

```bash
gh repo create portfolio --public --source=. --remote=origin --push
```

Expected: command prints the new repo URL (`https://github.com/davidscrapi2018-ux/portfolio`) and pushes `main`.

- [ ] **Step 2: Deploy to Vercel (personal account) — manual/interactive step**

This step requires an interactive login/account-selection prompt, so run it yourself in a terminal rather than through an automated agent:

```bash
npx vercel link
npx vercel --prod
```

When prompted, select your personal Vercel account/scope (not the `talvendigital` team). Confirm the printed production URL loads the site correctly.

- [ ] **Step 3: Record the deployment**

No code changes — nothing to commit for this step. Confirm `git log --oneline` shows all commits from Tasks 1–8 and `git status` is clean.
