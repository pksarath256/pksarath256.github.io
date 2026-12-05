"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Gamepad2, Search, Wrench, X } from "lucide-react";
import { engineeringNotes, projects } from "@/data/portfolio";

interface CommandPaletteProps {
  onClose: () => void;
  onOpenTools: () => void;
  onOpenArcade: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  action: () => void;
}

export function CommandPalette({
  onClose,
  onOpenTools,
  onOpenArcade,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const jumpTo = (hash: string) => {
    onClose();
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const items: CommandItem[] = [
    { id: "sec-about", group: "Sections", label: "About & Interactive Hero", action: () => jumpTo("#about") },
    { id: "sec-eng", group: "Sections", label: "Engineering & Technical Arsenal", action: () => jumpTo("#engineering") },
    { id: "sec-prod", group: "Sections", label: "Indie Products & Digital Builds", action: () => jumpTo("#products") },
    { id: "sec-notes", group: "Sections", label: "Engineering Field Notes", action: () => jumpTo("#notes") },
    { id: "sec-stories", group: "Sections", label: "Beyond Code — Life in Watercolor", action: () => jumpTo("#stories") },
    { id: "sec-contact", group: "Sections", label: "Collaborate & Contact Form", action: () => jumpTo("#contact") },
    {
      id: "tool-suite",
      group: "Interactive",
      label: "Open Client-Side Utility Suite (JSON, Base64, SHA-256, UUID)",
      action: () => {
        onClose();
        onOpenTools();
      },
    },
    {
      id: "arcade-hub",
      group: "Interactive",
      label: "Play Built-in HTML5 Canvas Mini-Games",
      action: () => {
        onClose();
        onOpenArcade();
      },
    },
    ...projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: `${p.title} — ${p.domainLabel}`,
      action: () => jumpTo("#products"),
    })),
    ...engineeringNotes.map((n) => ({
      id: `note-${n.id}`,
      group: "Notes",
      label: n.title,
      action: () => jumpTo("#notes"),
    })),
  ];

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-charcoal-900/55 p-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-parchment-300 bg-parchment-50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-parchment-200 px-4 py-3.5">
          <Search className="h-4 w-4 text-terracotta-600" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, note, or tool..."
            className="w-full bg-transparent text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-charcoal-500 hover:text-charcoal-900"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-charcoal-500">
              No matching sections, projects, or tools.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-parchment-200/70"
              >
                <div className="flex items-center gap-2.5">
                  {item.id === "tool-suite" && <Wrench className="h-3.5 w-3.5 text-terracotta-600" />}
                  {item.id === "arcade-hub" && <Gamepad2 className="h-3.5 w-3.5 text-terracotta-600" />}
                  <span className="text-sm font-medium text-charcoal-900">{item.label}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-charcoal-500">
                  {item.group}
                  <ArrowRight className="h-3 w-3" />
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
