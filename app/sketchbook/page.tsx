import type { Metadata } from "next";
import Sketchbook from "@/components/sketchbook/Sketchbook";

export const metadata: Metadata = { title: "Sketchbook", description: "An interactive paper sketchbook of cloud and DevOps diagrams." };

export default function SketchbookPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 pt-24">
      <h1 className="text-4xl font-semibold text-zinc-50">Sketchbook</h1>
      <p className="mb-8 mt-3 max-w-xl text-zinc-400">Diagrams I draw while learning. Turn the pages, tilt the book, and use the lens to read the small print.</p>
      <Sketchbook />
    </div>
  );
}
