"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import PostCard from "./PostCard";
import type { PostMeta } from "@/lib/blog";

export default function BlogList({ posts }: { posts: PostMeta[] }) {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const tags = useMemo(() => [...new Set(posts.flatMap((p) => p.tags))].sort(), [posts]);
  const shown = posts.filter((p) => {
    const hay = `${p.title} ${p.summary} ${p.tags.join(" ")}`.toLowerCase();
    return hay.includes(q.toLowerCase()) && (!tag || p.tags.includes(tag));
  });
  return (
    <>
      <label className="relative block">
        <span className="sr-only">Search posts</span>
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search posts"
          className="w-full rounded-lg border border-line bg-zinc-950 py-2.5 pl-10 pr-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-cyan focus:outline-none" />
      </label>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <button key={t} aria-pressed={tag === t} onClick={() => setTag(tag === t ? null : t)}
            className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${tag === t ? "border-cyan bg-cyan/10 text-cyan" : "border-line text-zinc-400 hover:text-zinc-200"}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-4">
        {shown.map((p) => <PostCard key={p.slug} post={p} />)}
        {shown.length === 0 && <p className="text-zinc-500">No posts match. Clear the search or pick another tag.</p>}
      </div>
    </>
  );
}
