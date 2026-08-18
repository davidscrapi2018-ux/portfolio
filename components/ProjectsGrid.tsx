import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { PlaceholderCard } from "@/components/PlaceholderCard";

const SLOT_COUNT = 6;

export function ProjectsGrid() {
  const placeholderCount = Math.max(SLOT_COUNT - projects.length, 0);

  return (
    <section id="proyectos" className="flex flex-col gap-8 py-20">
      <h2
        className="text-3xl font-semibold text-[var(--color-text)]"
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
