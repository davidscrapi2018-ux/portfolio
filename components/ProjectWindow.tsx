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
        <span
          style={{
            ...btnStyle,
            background: "linear-gradient(#f7a8a8,#d43b3b)",
            borderColor: "#8a1f1f",
            color: "#fff",
          }}
        >
          ×
        </span>
      </span>
    </div>
  );
}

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
            background:
              "radial-gradient(circle at 35% 35%, #fff, #5ea1ee 60%, #1c5bc9)",
          }}
        />
        <span
          style={{
            flex: 1,
            height: "4px",
            background: "#89b84a",
            borderRadius: "2px",
          }}
        />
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
