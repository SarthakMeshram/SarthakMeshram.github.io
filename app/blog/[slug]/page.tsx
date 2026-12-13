import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import { getAllPosts, getPost } from "@/lib/blog";
import { fmtDate } from "@/lib/format";
import { site } from "@/lib/site";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
import Toc from "@/components/Toc";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => getAllPosts().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: { title: post.title, description: post.summary, type: "article", publishedTime: post.date, tags: post.tags, authors: [site.name] },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <div className="mx-auto max-w-5xl px-6 pt-24 lg:grid lg:grid-cols-[1fr_14rem] lg:gap-12">
      <article className="min-w-0">
        <p className="font-mono text-xs text-zinc-500">{fmtDate(post.date)} · {post.readingTime} min read</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight text-zinc-50">{post.title}</h1>
        <ul className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
          {post.tags.map((t) => <li key={t} className="rounded border border-line px-2 py-0.5 text-cyan">{t}</li>)}
        </ul>
        <div className="mt-8 lg:hidden"><Toc toc={post.toc} /></div>
        <div className="prose prose-invert mt-8 max-w-none prose-headings:scroll-mt-24 prose-a:no-underline hover:prose-a:underline">
          <MDXRemote
            source={post.content}
            components={{ pre: CodeBlock, Callout }}
            options={{
              mdxOptions: {
                rehypePlugins: [rehypeSlug, [rehypePrettyCode, { theme: "github-dark-dimmed", keepBackground: false }]],
              },
            }}
          />
        </div>
      </article>
      <aside className="hidden lg:block"><div className="sticky top-24"><Toc toc={post.toc} /></div></aside>
    </div>
  );
}
