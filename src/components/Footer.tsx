import { ArrowUp, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-parchment-300/80 bg-parchment-200/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-charcoal-600 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 text-center">
          <span>
            © {new Date().getFullYear()} <strong className="text-charcoal-900">{profile.fullName}</strong>.
          </span>
          <span>•</span>
          <span>Crafted with Next.js, Tailwind CSS &amp; HTML5 Canvas</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-charcoal-700 hover:text-terracotta-600"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-charcoal-700 hover:text-terracotta-600"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-1 rounded-lg border border-parchment-300 bg-parchment-50 px-2.5 py-1 font-medium text-charcoal-800 hover:border-charcoal-900"
          >
            Back to Top
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
