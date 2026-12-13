import type { Post } from "@/lib/blog";

export default function Toc({ toc }: { toc: Post["toc"] }) {
  if (!toc.length) return null;
  const list = (
    <ul className="space-y-2 text-sm">
      {toc.map((h) => (
        <li key={h.id} className={h.depth === 3 ? "pl-4" : ""}>
          <a href={`#${h.id}`} className="text-zinc-400 hover:text-cyan">{h.text}</a>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <details className="mb-8 rounded-xl border border-line p-4 lg:hidden">
        <summary className="cursor-pointer text-sm font-medium text-zinc-200">On this page</summary>
        <div className="mt-3">{list}</div>
      </details>
      <nav aria-label="Table of contents" className="hidden lg:block">
        <p className="mb-3 font-mono text-xs text-zinc-500">On this page</p>
        {list}
      </nav>
    </>
  );
}
