import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/blog";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";
export const generateStaticParams = () => getAllPosts().map((p) => ({ slug: p.slug }));

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#09090b", color: "#fafafa", border: "2px solid #27272a" }}>
        <div style={{ display: "flex", fontSize: 28, color: "#10b981" }}>$ {site.name}</div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.15 }}>{post?.title ?? "Post"}</div>
        <div style={{ display: "flex", fontSize: 28, color: "#06b6d4" }}>{(post?.tags ?? []).join("  ")}</div>
      </div>
    ),
    size,
  );
}
