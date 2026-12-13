import type { Metadata } from "next";
import { site, stack, timeline } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "Background, stack and milestones." };

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-24">
      <h1 className="text-4xl font-semibold text-zinc-50">About</h1>
      <div className="prose prose-invert mt-6 max-w-none">
        <p>{site.bio}</p>
        <p>
          My path started with Computer Science and software projects in Java and Python. I'm now
          moving toward infrastructure: Linux and Docker first, then Infrastructure as Code with
          Terraform and Ansible, practised on an AWS lab. I take notes as I go and publish the
          useful ones on the blog.
        </p>
        <p>
          AIOps is where I want to go deeper: applying machine learning to detect anomalies, reduce
          alert noise and speed up incident response.
        </p>
      </div>

      <h2 className="mb-6 mt-16 text-2xl font-semibold text-zinc-50">Stack</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {stack.map((g) => (
          <div key={g.group} className="rounded-2xl border border-line bg-zinc-950/60 p-5">
            <h3 className="mb-3 text-sm text-zinc-400">{g.group}</h3>
            <ul className="flex flex-wrap gap-2 font-mono text-xs">
              {g.items.map((i) => (
                <li key={i.name} title={i.level === "learning" ? "Currently learning" : "Hands-on experience"}
                  className={`rounded-md border px-2.5 py-1 ${i.level === "learning" ? "border-dashed border-zinc-700 text-zinc-400" : "border-cyan/40 text-cyan"}`}>
                  {i.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-zinc-500">Dashed badges are tools I'm still learning.</p>

      <h2 className="mb-6 mt-16 text-2xl font-semibold text-zinc-50">Timeline</h2>
      <ol className="relative space-y-8 border-l border-line pl-6">
        {timeline.map((t) => (
          <li key={t.title} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-emerald" />
            <p className="font-mono text-xs text-zinc-500">{t.when}</p>
            <h3 className="mt-1 font-medium text-zinc-50">{t.title}</h3>
            <p className="mt-1 text-sm text-zinc-400">{t.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
