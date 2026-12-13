import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#09090b", color: "#fafafa", border: "2px solid #27272a" }}>
        <div style={{ display: "flex", fontSize: 28, color: "#10b981" }}>$ Focusing: {site.focus}</div>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, marginTop: 24 }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 36, color: "#06b6d4", marginTop: 16 }}>{site.title}</div>
      </div>
    ),
    size,
  );
}
