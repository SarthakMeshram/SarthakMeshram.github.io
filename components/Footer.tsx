import { Github, Linkedin, Twitter } from "lucide-react";
import CopyEmail from "./CopyEmail";
import { site } from "@/lib/site";

export default function Footer() {
  const l = "text-zinc-500 transition hover:text-cyan";
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-10">
        <p className="text-sm text-zinc-500">© {new Date().getFullYear()} {site.name}</p>
        <div className="flex items-center gap-5">
          <a className={l} href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github className="h-5 w-5" /></a>
          <a className={l} href={site.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></a>
          <a className={l} href={site.links.x} target="_blank" rel="noreferrer" aria-label="X"><Twitter className="h-5 w-5" /></a>
          <CopyEmail />
        </div>
      </div>
    </footer>
  );
}
