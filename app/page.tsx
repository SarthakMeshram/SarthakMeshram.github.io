import Link from "next/link";
import Hero from "@/components/Hero";
import Bento from "@/components/Bento";
import ProjectCard from "@/components/ProjectCard";
import PostCard from "@/components/PostCard";
import { projects } from "@/lib/site";
import { getAllPosts } from "@/lib/blog";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <>
      <Hero />
      <Bento />
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-zinc-50">Featured projects</h2>
          <Link href="/projects" className="text-sm text-cyan hover:underline">All projects</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <Link href="/sketchbook" className="block rounded-2xl border border-line bg-zinc-950/60 p-6 transition hover:border-cyan">
          <h2 className="text-2xl font-semibold text-zinc-50">Sketchbook</h2>
          <p className="mt-2 text-zinc-400">An interactive paper notebook of the diagrams I draw while learning cloud and DevOps.</p>
        </Link>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-zinc-50">Latest writing</h2>
          <Link href="/blog" className="text-sm text-cyan hover:underline">All posts</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}
