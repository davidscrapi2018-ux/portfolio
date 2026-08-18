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
