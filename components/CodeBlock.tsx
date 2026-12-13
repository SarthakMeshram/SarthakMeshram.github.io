"use client";
import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CodeBlock(props: React.ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(ref.current?.innerText ?? "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="relative">
      <button onClick={copy} aria-label="Copy code"
        className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-md border border-line bg-zinc-900 px-2 py-1 font-mono text-xs text-zinc-400 hover:text-zinc-100">
        {copied ? <><Check className="h-3 w-3 text-emerald" /> Copied</> : <><Copy className="h-3 w-3" /> Copy</>}
      </button>
      <pre ref={ref} {...props} />
    </div>
  );
}
