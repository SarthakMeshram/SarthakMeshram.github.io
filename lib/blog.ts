import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";

const dir = path.join(process.cwd(), "content/blog");

export type PostMeta = {
  slug: string; title: string; date: string; summary: string; tags: string[]; readingTime: number;
};
export type Post = PostMeta & { content: string; toc: { id: string; text: string; depth: number }[] };

const files = () => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f)) : []);

function parse(file: string): Post | null {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const { data, content } = matter(raw);
  if (data.published === false) return null;
  const words = content.split(/\s+/).filter(Boolean).length;
  const slugger = new GithubSlugger();
  const toc = [...content.matchAll(/^(##|###)\s+(.+)$/gm)].map((m) => {
    const text = m[2].replace(/[`*_]/g, "").trim();
    return { id: slugger.slug(text), text, depth: m[1].length };
  });
  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title ?? "Untitled"),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
    summary: String(data.summary ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTime: Math.max(1, Math.round(words / 220)),
    content, toc,
  };
}

export function getAllPosts(): Post[] {
  return files().map(parse).filter((p): p is Post => !!p).sort((a, b) => (a.date < b.date ? 1 : -1));
}
export const getPost = (slug: string) => getAllPosts().find((p) => p.slug === slug);
