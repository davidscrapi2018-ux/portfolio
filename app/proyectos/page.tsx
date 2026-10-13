import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ArrowIcon } from "@/components/icons";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Proyectos" };

export default function ProyectosPage() {
  return (
    <PageShell eyebrow="ARCHIVO" title="Proyectos" subtitle="REGISTRO_DE_PROYECTOS // ORDEN CRONOLÓGICO">
      <ol className="log">
        {projects.map((p, i) => (
          <li key={p.title} className="log-entry">
            <div className="log-meta">
              <span>{String(projects.length - i).padStart(3, "0")}</span>
              <span>{p.year}</span>
            </div>
            <div className="log-content">
              <h2 className="log-title">
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.title}
                  <ArrowIcon className="log-arrow" />
                </a>
              </h2>
              <p className="log-text">{p.description}</p>
              <ul className="chips chips--small">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {p.repoUrl && (
                <a className="term-link" href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                  {"// CÓDIGO"}
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className="log-end">{"> FIN_DEL_REGISTRO — más proyectos en camino_"}</p>
    </PageShell>
  );
}
