"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/site";

export default function ProjectCard({ p }: { p: Project }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 220, damping: 22 });

  return (
    <motion.a
      href={p.repo}
      target="_blank"
      rel="noreferrer"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group flex h-full flex-col rounded-2xl border border-line bg-zinc-950/60 p-6 transition-colors hover:border-cyan/60"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-medium text-zinc-50">{p.name}</h3>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition group-hover:text-cyan" />
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{p.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
        {p.tech.map((t) => (
          <li key={t} className="rounded border border-line px-2 py-0.5 text-emerald">{t}</li>
        ))}
      </ul>
    </motion.a>
  );
}
