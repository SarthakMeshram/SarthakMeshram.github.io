"use client";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search, ZoomIn, ZoomOut } from "lucide-react";
import { pages as defaultPages } from "./plates";
import "./sketchbook.css";

const STRIPS = 12;      // nested strips per leaf: more = smoother curl, more DOM
const CURL = 5;         // degrees of extra bend per strip at peak of a flip
const LENS_R = 70, LENS_S = 2.4;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const vars = (o: Record<string, string | number>) => o as React.CSSProperties;

// Each strip is a child of the previous one, so every strip inherits all bends before it.
const Strip = memo(function Strip({ d }: { d: number }) {
  return (
    <div className="sb-strip" style={vars({ "--d": d })}>
      <div className="sb-face sb-front" />
      <div className="sb-face sb-back" />
      {d < STRIPS - 1 && <Strip d={d + 1} />}
    </div>
  );
});

type Drag = { k: number; x0: number; p0: number; lastP: number; lastT: number; v: number; moved: boolean; side: 1 | -1 };

export default function Sketchbook({ pages = defaultPages }: { pages?: string[] }) {
  const leafCount = Math.floor(pages.length / 2);
  const stageRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prog = useRef<number[]>(Array(leafCount).fill(0));
  const vel = useRef<number[]>(Array(leafCount).fill(0));
  const target = useRef<number[]>(Array(leafCount).fill(0));
  const spreadRef = useRef(0);
  const drag = useRef<Drag | null>(null);
  const raf = useRef(0);
  const last = useRef(0);
  const zoomRef = useRef(1);

  const [w, setW] = useState(360);
  const h = Math.round(w * 1.36);
  const [spread, setSpread] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [lensOn, setLensOn] = useState(false);
  const [lens, setLens] = useState({ x: 0, y: 0 });

  // size the book to its container
  useEffect(() => {
    const el = stageRef.current!;
    const ro = new ResizeObserver(() => setW(clamp(Math.floor(el.clientWidth / 2 - 14), 110, 400)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const apply = useCallback((k: number, p: number) => {
    const el = leafRefs.current[k];
    if (!el) return;
    const s = Math.sin(Math.PI * p);
    el.classList.toggle("flat", p < 0.0005 || p > 0.9995); // at rest: one flat face, no strip seams
    el.style.setProperty("--p", p.toFixed(4));
    el.style.setProperty("--bend", `${(-CURL * s).toFixed(2)}deg`);
    el.style.setProperty("--shade", (s * 0.95).toFixed(3));
    el.style.setProperty("--z", `${(p > 0.5 ? k : -k) * 0.8}px`);
  }, []);

  useEffect(() => { for (let k = 0; k < leafCount; k++) apply(k, prog.current[k]); }, [apply, leafCount]);

  const tick = useCallback((t: number) => {
    const dt = Math.min(0.032, (t - last.current) / 1000 || 0.016);
    last.current = t;
    let busy = false;
    for (let k = 0; k < leafCount; k++) {
      if (drag.current?.k === k) continue;
      const tg = target.current[k], p = prog.current[k];
      let v = vel.current[k];
      if (Math.abs(tg - p) < 0.0005 && Math.abs(v) < 0.002) {
        if (p !== tg) { prog.current[k] = tg; apply(k, tg); }
        vel.current[k] = 0;
        continue;
      }
      v += ((tg - p) * 140 - v * 17) * dt;
      let np = p + v * dt;
      if (np < 0 || np > 1) { np = clamp(np, 0, 1); v = 0; }
      prog.current[k] = np; vel.current[k] = v;
      apply(k, np);
      busy = true;
    }
    raf.current = busy ? requestAnimationFrame(tick) : 0;
  }, [apply, leafCount]);

  const kick = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      target.current.forEach((tg, k) => { prog.current[k] = tg; vel.current[k] = 0; apply(k, tg); });
      return;
    }
    if (!raf.current) { last.current = performance.now(); raf.current = requestAnimationFrame(tick); }
  }, [apply, tick]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const commit = useCallback(() => {
    spreadRef.current = target.current.reduce((a, b) => a + b, 0);
    setSpread(spreadRef.current);
    kick();
  }, [kick]);

  const flip = useCallback((dir: 1 | -1) => {
    const s = spreadRef.current;
    if (dir > 0 && s < leafCount) target.current[s] = 1;
    else if (dir < 0 && s > 0) target.current[s - 1] = 0;
    else return;
    commit();
  }, [commit, leafCount]);

  const setPose = (nx: number, ny: number) => {
    const b = bookRef.current;
    if (!b) return;
    const z = zoomRef.current;
    b.style.setProperty("--tx", `${12 - ny * 14}deg`);
    b.style.setProperty("--ty", `${nx * 18}deg`);
    b.style.setProperty("--px", `${-nx * (z - 1) * w * 1.3}px`);
    b.style.setProperty("--py", `${-ny * (z - 1) * h * 0.9}px`);
  };
  const resetPose = () => ["--tx", "--ty", "--px", "--py"].forEach((p) => bookRef.current?.style.removeProperty(p));

  useEffect(() => { zoomRef.current = zoom; if (zoom === 1) resetPose(); }, [zoom]);

  // ctrl / cmd + wheel (and trackpad pinch) zooms without hijacking normal page scroll
  useEffect(() => {
    const el = stageRef.current!;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      setZoom((z) => clamp(+(z - e.deltaY * 0.01).toFixed(2), 1, 2.2));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-nodrag]")) return;
    const r = bookRef.current!.getBoundingClientRect();
    const side: 1 | -1 = e.clientX - (r.left + r.width / 2) >= 0 ? 1 : -1;
    const s = spreadRef.current;
    const k = side === 1 ? (s < leafCount ? s : -1) : s > 0 ? s - 1 : -1;
    if (k < 0) return;
    drag.current = { k, x0: e.clientX, p0: prog.current[k], lastP: prog.current[k], lastT: performance.now(), v: 0, moved: false, side };
    vel.current[k] = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add("dragging");
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d) {
      const dx = e.clientX - d.x0;
      if (Math.abs(dx) > 4) d.moved = true;
      const p = clamp(d.p0 - dx / (2 * w * zoomRef.current), 0, 1);
      const now = performance.now();
      d.v = (p - d.lastP) / Math.max(1, now - d.lastT) * 1000;
      d.lastP = p; d.lastT = now;
      prog.current[d.k] = p;
      apply(d.k, p);
      return;
    }
    if (e.pointerType !== "mouse") return;
    const r = stageRef.current!.getBoundingClientRect();
    setPose((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    e.currentTarget.classList.remove("dragging");
    if (!d) return;
    const p = prog.current[d.k];
    vel.current[d.k] = d.moved ? d.v * 0.5 : 0;
    target.current[d.k] = d.moved ? (p + d.v * 0.18 > 0.5 ? 1 : 0) : d.side === 1 ? 1 : 0;
    commit();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") flip(1);
    if (e.key === "ArrowLeft") flip(-1);
  };

  // magnifier drag
  const lensDrag = useRef<{ x: number; y: number; lx: number; ly: number } | null>(null);
  const toggleLens = () => {
    setLensOn((on) => !on);
    setLens({ x: w * 1.5, y: h * 0.42 });
  };

  const total = leafCount + 1;
  const left = spread > 0 ? pages[2 * spread - 1] : null;
  const right = spread < leafCount ? pages[2 * spread] : null;
  const btn = "inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-cyan hover:text-cyan disabled:opacity-40 disabled:hover:border-line disabled:hover:text-zinc-300";

  return (
    <div>
      <div
        ref={stageRef}
        className="sb-stage"
        style={vars({ "--w": `${w}px`, "--h": `${h}px`, "--n": STRIPS, "--zoom": zoom, height: Math.round(h * 1.3) })}
        tabIndex={0}
        role="group"
        aria-label="Sketchbook. Drag a page to turn it, or use the arrow keys."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={() => !drag.current && resetPose()}
        onKeyDown={onKeyDown}
      >
        <div ref={bookRef} className="sb-book">
          <div className="sb-board" />
          <div className="sb-base l" />
          <div className="sb-base r" />
          <div className="sb-leaves">
            {Array.from({ length: leafCount }, (_, k) => (
              <div key={k} ref={(el) => { leafRefs.current[k] = el; }} className="sb-leaf"
                style={vars({ "--front": `url("${pages[2 * k]}")`, "--back": `url("${pages[2 * k + 1]}")` })}>
                <Strip d={0} />
              </div>
            ))}
          </div>
          {lensOn && (
            <div
              className="sb-lens"
              data-nodrag
              style={{ left: lens.x - LENS_R, top: lens.y - LENS_R }}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); lensDrag.current = { x: e.clientX, y: e.clientY, lx: lens.x, ly: lens.y }; }}
              onPointerMove={(e) => {
                const d = lensDrag.current;
                if (!d) return;
                setLens({ x: clamp(d.lx + (e.clientX - d.x) / zoom, 0, w * 2), y: clamp(d.ly + (e.clientY - d.y) / zoom, 0, h) });
              }}
              onPointerUp={() => { lensDrag.current = null; }}
              aria-label="Magnifying glass. Drag to move."
            >
              <div className="sb-lens-inner"
                style={{ width: w * 2, height: h, transform: `translate(${LENS_R - lens.x * LENS_S}px, ${LENS_R - lens.y * LENS_S}px) scale(${LENS_S})` }}>
                <div style={{ width: w, height: h, backgroundImage: left ? `url("${left}")` : "none" }} />
                <div style={{ width: w, height: h, backgroundImage: right ? `url("${right}")` : "none" }} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button className={btn} onClick={() => flip(-1)} disabled={spread === 0} aria-label="Previous spread"><ChevronLeft className="h-3.5 w-3.5" /> Prev</button>
          <button className={btn} onClick={() => flip(1)} disabled={spread === leafCount} aria-label="Next spread">Next <ChevronRight className="h-3.5 w-3.5" /></button>
        </div>
        <p className="font-mono text-xs text-zinc-500" aria-live="polite">Spread {spread + 1} of {total}</p>
        <div className="flex gap-2">
          <button className={btn} onClick={() => setZoom((z) => clamp(+(z - 0.3).toFixed(1), 1, 2.2))} disabled={zoom <= 1} aria-label="Zoom out"><ZoomOut className="h-3.5 w-3.5" /></button>
          <button className={btn} onClick={() => setZoom((z) => clamp(+(z + 0.3).toFixed(1), 1, 2.2))} disabled={zoom >= 2.2} aria-label="Zoom in"><ZoomIn className="h-3.5 w-3.5" /></button>
          <button className={`${btn} ${lensOn ? "!border-cyan !text-cyan" : ""}`} onClick={toggleLens} aria-pressed={lensOn}><Search className="h-3.5 w-3.5" /> Lens</button>
        </div>
      </div>
      <p className="mt-3 text-xs text-zinc-500">Drag a page to turn it, click a page edge to flip, move the pointer to tilt. Ctrl or Cmd + scroll zooms; arrow keys also work.</p>
    </div>
  );
}
