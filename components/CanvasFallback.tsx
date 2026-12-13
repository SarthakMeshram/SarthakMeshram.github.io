"use client";
import { useEffect, useRef } from "react";

// Lightweight 2D node mesh used when WebGL is unavailable or reduced motion is on.
export default function CanvasFallback({ animate = true }: { animate?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, raf = 0;
    const nodes = Array.from({ length: 55 }, () => ({
      x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.0004, vy: (Math.random() - 0.5) * 0.0004,
    }));
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        if (animate) {
          n.x = (n.x + n.vx + 1) % 1; n.y = (n.y + n.vy + 1) % 1;
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = (nodes[i].x - nodes[j].x) * w, dy = (nodes[i].y - nodes[j].y) * h;
          const d = Math.hypot(dx, dy);
          if (d < 140) {
            ctx.strokeStyle = `rgba(6,182,212,${0.18 * (1 - d / 140)})`;
            ctx.beginPath(); ctx.moveTo(nodes[i].x * w, nodes[i].y * h); ctx.lineTo(nodes[j].x * w, nodes[j].y * h); ctx.stroke();
          }
        }
      }
      ctx.fillStyle = "#10b981";
      for (const n of nodes) { ctx.beginPath(); ctx.arc(n.x * w, n.y * h, 1.8, 0, 6.283); ctx.fill(); }
      if (animate) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [animate]);
  return <canvas ref={ref} className="h-full w-full" aria-hidden />;
}
