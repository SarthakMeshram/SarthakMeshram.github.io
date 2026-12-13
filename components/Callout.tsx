const styles = {
  note: "border-cyan/40 bg-cyan/5",
  tip: "border-emerald/40 bg-emerald/5",
  warning: "border-amber-500/40 bg-amber-500/5",
} as const;

export default function Callout({ title, type = "note", children }: {
  title: string; type?: keyof typeof styles; children: React.ReactNode;
}) {
  return (
    <details open className={`not-prose my-6 rounded-xl border p-4 ${styles[type]}`}>
      <summary className="cursor-pointer select-none font-medium text-zinc-100">{title}</summary>
      <div className="mt-2 text-sm leading-relaxed text-zinc-300">{children}</div>
    </details>
  );
}
