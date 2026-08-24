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
        <ProjectWindow
          key={project?.title ?? `placeholder-${i}`}
          project={project}
          style={SLOT_POSITIONS[i]}
        />
      ))}
      <ContactPanel open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
