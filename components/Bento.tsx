import { Github, MapPin, Target } from "lucide-react";
import { site, stack } from "@/lib/site";

const card = "rounded-2xl border border-line bg-zinc-950/60 p-6";

export default function Bento() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-8 text-2xl font-semibold text-zinc-50">At a glance</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <div className={card}>
          <MapPin className="mb-4 h-5 w-5 text-emerald" />
          <p className="text-sm text-zinc-500">Based in</p>
          <p className="mt-1 text-xl font-medium text-zinc-50">{site.location}</p>
        </div>
        <div className={`${card} md:col-span-2`}>
          <Target className="mb-4 h-5 w-5 text-cyan" />
          <p className="text-sm text-zinc-500">Current focus</p>
          <ul className="mt-3 flex flex-wrap gap-2 font-mono text-sm">
            {["AWS automation", "AIOps", "Kubernetes"].map((f) => (
              <li key={f} className="rounded-md border border-line px-3 py-1 text-zinc-200">{f}</li>
            ))}
          </ul>
        </div>
        <div className={`${card} md:col-span-2`}>
          <p className="mb-4 text-sm text-zinc-500">Tools <span className="ml-2 text-xs">(dashed = still learning)</span></p>
          <div className="space-y-3">
            {stack.map((g) => (
              <div key={g.group} className="flex flex-wrap items-center gap-2">
                <span className="w-44 shrink-0 text-xs text-zinc-500">{g.group}</span>
                {g.items.map((i) => (
                  <span key={i.name}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs ${i.level === "learning" ? "border-dashed border-zinc-700 text-zinc-400" : "border-cyan/40 text-cyan"}`}>
                    {i.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <a href={site.links.github} target="_blank" rel="noreferrer"
          className={`${card} group flex flex-col justify-between transition hover:border-emerald`}>
          <Github className="h-5 w-5 text-zinc-300" />
          <div>
            <p className="mt-8 text-sm text-zinc-500">Code and open source</p>
            <p className="mt-1 font-mono text-emerald group-hover:underline">github.com/SarthakMeshram</p>
          </div>
        </a>
      </div>
    </section>
  );
}
