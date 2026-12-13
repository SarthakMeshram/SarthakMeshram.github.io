import type { Metadata } from "next";
import ProjectsGrid from "@/components/ProjectsGrid";
import { projects } from "@/lib/site";

export const metadata: Metadata = { title: "Projects", description: "Selected repositories on GitHub." };

export default function Projects() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-24">
      <h1 className="text-4xl font-semibold text-zinc-50">Projects</h1>
      <p className="mb-10 mt-3 text-zinc-400">Each card links to the repository on GitHub.</p>
      <ProjectsGrid projects={projects} />
    </div>
  );
}
