"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, FolderGit2, Github, Home, NotebookPen, User } from "lucide-react";
import { site } from "@/lib/site";

const items = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/about", label: "About", Icon: User },
  { href: "/projects", label: "Projects", Icon: FolderGit2 },
  { href: "/blog", label: "Blog", Icon: BookOpen },
  { href: "/sketchbook", label: "Sketchbook", Icon: NotebookPen },
];

export default function Dock() {
  const path = usePathname();
  const base = "relative flex h-11 w-11 items-center justify-center rounded-xl text-zinc-300 transition-colors hover:bg-white/10 hover:text-white";
  return (
    <nav aria-label="Main" className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <ul className="flex items-center gap-1.5 rounded-2xl border border-white/10 bg-zinc-900/60 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
        {items.map(({ href, label, Icon }) => {
          const active = href === "/" ? path === "/" : path.startsWith(href);
          return (
            <motion.li key={href} whileHover={{ y: -6, scale: 1.18 }} transition={{ type: "spring", stiffness: 400, damping: 18 }}>
              <Link href={href} aria-label={label} title={label} aria-current={active ? "page" : undefined}
                className={`${base} ${active ? "text-cyan" : ""}`}>
                <Icon className="h-5 w-5" />
                {active && <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-cyan" />}
              </Link>
            </motion.li>
          );
        })}
        <li className="mx-1 h-6 w-px bg-white/10" aria-hidden />
        <motion.li whileHover={{ y: -6, scale: 1.18 }} transition={{ type: "spring", stiffness: 400, damping: 18 }}>
          <a href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" className={base}>
            <Github className="h-5 w-5" />
          </a>
        </motion.li>
      </ul>
    </nav>
  );
}
