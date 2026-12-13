import type { Metadata } from "next";
import BlogList from "@/components/BlogList";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = { title: "Blog", description: "Engineering notes on cloud, IaC and AIOps." };

export default function Blog() {
  const posts = getAllPosts().map(({ content, toc, ...meta }) => meta);
  return (
    <div className="mx-auto max-w-3xl px-6 pt-24">
      <h1 className="text-4xl font-semibold text-zinc-50">Engineering blog</h1>
      <p className="mb-8 mt-3 text-zinc-400">Notes from building and learning. <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/rss.xml`} className="text-cyan hover:underline">RSS</a></p>
      <BlogList posts={posts} />
    </div>
  );
}
