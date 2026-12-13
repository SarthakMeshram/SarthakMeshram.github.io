"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import HeroBackground from "./HeroBackground";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <HeroBackground />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto flex min-h-[88vh] max-w-5xl flex-col justify-center px-6 py-24"
      >
        <span className="mb-8 inline-flex w-fit items-center gap-2 rounded-md border border-line bg-zinc-950/70 px-3 py-1.5 font-mono text-xs text-zinc-300 backdrop-blur">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald" />
          <span className="text-emerald">$</span> Focusing: {site.focus}
        </span>
        <h1 className="text-5xl font-semibold tracking-tight text-zinc-50 sm:text-7xl">{site.name}</h1>
        <p className="mt-4 font-mono text-lg text-cyan sm:text-xl">{site.title}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">{site.bio}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/projects" className="rounded-lg bg-cyan px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-cyan/80">
            Explore projects
          </Link>
          <Link href="/blog" className="rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-emerald hover:text-emerald">
            Read the engineering blog
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
