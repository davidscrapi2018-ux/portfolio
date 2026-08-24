# Portfolio

Personal portfolio site. Next.js (App Router) + TypeScript + Tailwind CSS. Fully static — no backend, database, or CMS.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding a project

Edit `data/projects.ts` and append an object to the `projects` array:

```ts
{
  title: "Project name",
  description: "Short description.",
  tags: ["Next.js", "TypeScript"],
  repoUrl: "https://github.com/...",   // optional
  demoUrl: "https://...",              // optional
}
```

The projects grid always shows 6 slots — real projects fill in first, remaining slots show a "Próximamente" placeholder. Once there are more than 6 real projects, all of them render (no placeholders, nothing truncated).
