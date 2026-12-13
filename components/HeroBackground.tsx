"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import CanvasFallback from "./CanvasFallback";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => null });

export default function HeroBackground() {
  const [mode, setMode] = useState<"pending" | "webgl" | "canvas" | "static">("pending");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setMode("static");
    try {
      const c = document.createElement("canvas");
      setMode(c.getContext("webgl2") || c.getContext("webgl") ? "webgl" : "canvas");
    } catch {
      setMode("canvas");
    }
  }, []);
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_40%,black_30%,transparent_75%)]" aria-hidden>
      {mode === "webgl" && <HeroScene />}
      {mode === "canvas" && <CanvasFallback />}
      {mode === "static" && <CanvasFallback animate={false} />}
    </div>
  );
}
