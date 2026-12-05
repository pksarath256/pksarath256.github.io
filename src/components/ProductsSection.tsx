"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Gamepad2,
  Github,
  Layers,
  X,
} from "lucide-react";
import { ProjectItem, projects } from "@/data/portfolio";

interface ProductsSectionProps {
  onOpenArcade: (initialGame?: "snake" | "breakout" | "dodger") => void;
}

const categories = ["All", "Web & AI", "Backend & Systems", "Mobile", "Open Source"] as const;

export function ProductsSection({ onOpenArcade }: ProductsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="products"
      className="mx-auto max-w-6xl border-t border-parchment-300/80 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            SECTION 02 // BUILT &amp; SHIPPED
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl lg:text-5xl">
            Indie Products &amp;{" "}
            <span className="font-serif font-normal italic text-terracotta-600">
              Digital Builds
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-700">
            Selected web platforms, backend engines, developer utilities, and side-project
            experiments built from scratch.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-charcoal-900 bg-charcoal-900 text-parchment-100"
                    : "border-parchment-300 bg-parchment-50 text-charcoal-700 hover:border-terracotta-500/50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* HTML5 Canvas Arcade Banner */}
      <div className="mt-8 flex flex-col justify-between gap-5 rounded-3xl border border-charcoal-800 bg-charcoal-900 p-6 text-parchment-100 shadow-editorial lg:flex-row lg:items-center lg:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-terracotta-500/40 bg-terracotta-500/20 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-terracotta-100">
            <Gamepad2 className="h-3.5 w-3.5" />
            HTML5 Canvas Arcade Lab
          </div>
          <h3 className="mt-3 text-xl font-bold sm:text-2xl">
            Take a Break: Play 3 Built-In Mini-Games
          </h3>
          <p className="mt-1 text-sm text-parchment-300">
            Canvas Snake • Neon Brick Breaker • Astro Dodger. 60fps canvas physics, synthesized
            Web Audio &amp; zero install.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenArcade("snake")}
            className="rounded-xl border border-charcoal-700 bg-charcoal-800 px-3.5 py-2 text-xs font-semibold text-parchment-100 transition hover:border-terracotta-500 hover:bg-charcoal-700"
          >
            🐍 Snake
          </button>
          <button
            type="button"
            onClick={() => onOpenArcade("breakout")}
            className="rounded-xl border border-charcoal-700 bg-charcoal-800 px-3.5 py-2 text-xs font-semibold text-parchment-100 transition hover:border-terracotta-500 hover:bg-charcoal-700"
          >
            🧱 Breakout
          </button>
          <button
            type="button"
            onClick={() => onOpenArcade("dodger")}
            className="rounded-xl border border-charcoal-700 bg-charcoal-800 px-3.5 py-2 text-xs font-semibold text-parchment-100 transition hover:border-terracotta-500 hover:bg-charcoal-700"
          >
            🚀 Dodger
          </button>
          <button
            type="button"
            onClick={() => onOpenArcade("snake")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-terracotta-600 px-4 py-2 text-xs font-semibold text-parchment-50 transition hover:bg-terracotta-500"
          >
            Open Arcade Hub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Project Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between rounded-3xl border border-parchment-300 bg-parchment-50/90 p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-terracotta-500/50 hover:shadow-editorial-hover"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-terracotta-600">
                  {project.badge}
                </span>
                <span className="rounded-full border border-parchment-300 bg-parchment-100 px-2.5 py-0.5 text-[11px] font-medium text-charcoal-600">
                  {project.domainLabel}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold text-charcoal-900 transition-colors group-hover:text-terracotta-600">
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-charcoal-700">{project.summary}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-parchment-200 bg-parchment-100 px-2.5 py-1 font-mono text-[11px] text-charcoal-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-parchment-200 pt-4">
              <span className="text-xs font-medium text-charcoal-500">{project.category}</span>

              <button
                type="button"
                onClick={() => setInspectedProject(project)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-900 transition hover:text-terracotta-600"
              >
                Inspect Architecture
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Architecture Inspector Modal */}
      {inspectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-900/55 p-4 backdrop-blur-sm"
          onClick={() => setInspectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-parchment-300 bg-parchment-50 p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-parchment-200 pb-4">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-terracotta-600">
                  {inspectedProject.badge} • {inspectedProject.domainLabel}
                </div>
                <h3 className="mt-1 text-2xl font-bold text-charcoal-900">
                  {inspectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setInspectedProject(null)}
                className="rounded-xl border border-parchment-300 bg-parchment-100 p-2 text-charcoal-700 hover:text-charcoal-900"
                aria-label="Close architecture inspector"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-charcoal-700">
              {inspectedProject.summary}
            </p>

            <div className="mt-5">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-charcoal-500">
                <Layers className="h-3.5 w-3.5 text-terracotta-600" />
                Architecture Decisions
              </div>
              <ul className="mt-2.5 space-y-2.5">
                {inspectedProject.architectureNotes.map((note) => (
                  <li
                    key={note}
                    className="rounded-xl border border-parchment-200 bg-parchment-100/80 p-3 text-sm text-charcoal-800"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-charcoal-500">
                Key Highlights
              </div>
              <ul className="mt-2 space-y-1.5">
                {inspectedProject.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-charcoal-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-sage-600" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-parchment-200 pt-4">
              {inspectedProject.repoUrl && (
                <a
                  href={inspectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-charcoal-900 px-4 py-2 text-xs font-semibold text-parchment-100 hover:bg-terracotta-600"
                >
                  <Github className="h-3.5 w-3.5" />
                  View Repository
                </a>
              )}
              {inspectedProject.liveUrl && (
                <a
                  href={inspectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-parchment-300 bg-parchment-100 px-4 py-2 text-xs font-semibold text-charcoal-900 hover:border-terracotta-600"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Live Site
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
