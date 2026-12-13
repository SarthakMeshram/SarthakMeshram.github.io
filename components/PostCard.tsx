import Link from "next/link";
import { fmtDate } from "@/lib/format";
import type { PostMeta } from "@/lib/blog";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`}
      className="block rounded-2xl border border-line bg-zinc-950/60 p-6 transition hover:border-emerald">
      <p className="font-mono text-xs text-zinc-500">{fmtDate(post.date)} · {post.readingTime} min read</p>
      <h3 className="mt-2 text-lg font-medium text-zinc-50">{post.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{post.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
        {post.tags.map((t) => <li key={t} className="rounded border border-line px-2 py-0.5 text-cyan">{t}</li>)}
      </ul>
    </Link>
  );
}
