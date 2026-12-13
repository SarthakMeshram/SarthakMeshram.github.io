"use client";
import { useState } from "react";
import { Check, Mail } from "lucide-react";
import { site } from "@/lib/site";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(site.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
      className="inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-emerald hover:text-emerald"
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Mail className="h-3.5 w-3.5" />}
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}
