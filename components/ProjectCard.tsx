import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
      <div className="flex flex-col gap-2">
        <h3
          className="text-xl font-semibold text-[var(--color-text)]"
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
        {(project.repoUrl || project.demoUrl) && (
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
        )}
      </div>
    </div>
  );
}
