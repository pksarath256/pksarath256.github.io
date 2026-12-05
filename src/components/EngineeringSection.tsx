"use client";

import { useState } from "react";
import { CheckCircle2, Cloud, Code2, Layers, Server } from "lucide-react";
import { currentRole, stackCategories } from "@/data/portfolio";

const tabIcons: Record<string, React.ReactNode> = {
  backend: <Server className="h-4 w-4" />,
  frontend: <Code2 className="h-4 w-4" />,
  cloud: <Cloud className="h-4 w-4" />,
};

export function EngineeringSection() {
  const [activeTabId, setActiveTabId] = useState<string>(stackCategories[0].id);
  const activeStack =
    stackCategories.find((item) => item.id === activeTabId) ?? stackCategories[0];

  return (
    <section
      id="engineering"
      className="mx-auto max-w-6xl border-t border-parchment-300/80 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Section Header */}
      <div className="max-w-2xl">
        <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
          SECTION 01 // ARCHITECTURE &amp; ARSENAL
        </div>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl lg:text-5xl">
          Engineering Systems &amp;{" "}
          <span className="font-serif font-normal italic text-terracotta-600">
            Technical Arsenal
          </span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-charcoal-700">
          Building maintainable full-stack applications with strong typed boundaries,
          responsive editorial interfaces, and reliable cloud delivery pipelines.
        </p>
      </div>

      {/* Current Focus Card */}
      <div className="mt-10 rounded-3xl border border-parchment-300 bg-parchment-50/90 p-6 shadow-editorial sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-parchment-200 pb-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-sage-100 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sage-700">
              <span className="h-2 w-2 rounded-full bg-sage-600" />
              {currentRole.eyebrow}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-charcoal-900 sm:text-3xl">
              {currentRole.title}{" "}
              <span className="font-serif font-normal italic text-terracotta-600">
                @ {currentRole.company}
              </span>
            </h3>
            <p className="mt-1 text-sm text-charcoal-500">{currentRole.subtitle}</p>
          </div>
          <div className="rounded-xl border border-parchment-300 bg-parchment-100 px-3.5 py-2 font-mono text-xs text-charcoal-700">
            {currentRole.location}
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-charcoal-700">
              {currentRole.description}
            </p>
            <ul className="mt-5 space-y-3">
              {currentRole.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-charcoal-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-600" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 lg:col-span-5">
            {currentRole.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-parchment-300/80 bg-parchment-100/75 p-4"
              >
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-charcoal-400">
                  {item.label}
                </div>
                <div className="mt-1 text-sm font-bold text-charcoal-900">{item.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-charcoal-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabbed Technical Arsenal */}
      <div className="mt-10">
        <div className="flex flex-wrap gap-2">
          {stackCategories.map((cat) => {
            const active = cat.id === activeStack.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTabId(cat.id)}
                className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "border-charcoal-900 bg-charcoal-900 text-parchment-100 shadow-sm"
                    : "border-parchment-300 bg-parchment-50 text-charcoal-700 hover:border-terracotta-500/50 hover:text-charcoal-900"
                }`}
              >
                {tabIcons[cat.id] ?? <Layers className="h-4 w-4" />}
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-3xl border border-parchment-300 bg-parchment-50/90 p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-parchment-200 pb-4">
            <h3 className="text-xl font-bold text-charcoal-900">{activeStack.label}</h3>
            <p className="text-sm text-charcoal-500">{activeStack.subtitle}</p>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
                Core Technologies &amp; Capabilities
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeStack.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-parchment-300 bg-parchment-100 px-3 py-1.5 font-mono text-xs font-medium text-charcoal-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
                Engineering Proof Points
              </div>
              <ul className="mt-3 space-y-3">
                {activeStack.proofPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 rounded-xl border border-parchment-200 bg-parchment-100/60 p-3 text-sm text-charcoal-700"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
