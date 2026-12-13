"use client";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { projectFilters, type Project } from "@/lib/site";

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.tags.includes(active));
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {projectFilters.map((f) => (
          <button key={f} role="tab" aria-selected={active === f} onClick={() => setActive(f)}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition ${active === f ? "border-cyan bg-cyan/10 text-cyan" : "border-line text-zinc-400 hover:text-zinc-200"}`}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => <ProjectCard key={p.name} p={p} />)}
      </div>
      {shown.length === 0 && <p className="text-zinc-500">No projects with this tag yet.</p>}
    </>
  );
}
