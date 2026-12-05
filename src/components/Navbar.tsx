"use client";

import { useState } from "react";
import { Github, Menu, Search, Wrench, X } from "lucide-react";
import { profile } from "@/data/portfolio";

interface NavbarProps {
  onOpenPalette: () => void;
  onOpenTools: () => void;
  onOpenArcade: () => void;
}

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Engineering", href: "#engineering" },
  { label: "Products", href: "#products" },
  { label: "Notes", href: "#notes" },
  { label: "Stories", href: "#stories" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenPalette, onOpenTools, onOpenArcade }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-parchment-300/80 bg-parchment-100/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#about" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-charcoal-900 font-serif text-lg italic text-parchment-100 shadow-sm transition-transform group-hover:-rotate-3">
            {profile.monogram}
          </div>
          <div className="leading-tight">
            <div className="font-mono text-xs font-semibold tracking-wider text-charcoal-900">
              {profile.navName}
            </div>
            <div className="text-[11px] text-charcoal-400">{profile.location}</div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-charcoal-700 transition-colors hover:bg-parchment-200/80 hover:text-charcoal-900"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenTools}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-charcoal-700 transition-colors hover:bg-parchment-200/80 hover:text-terracotta-600"
          >
            <Wrench className="h-3.5 w-3.5" />
            Tools
          </button>
          <button
            type="button"
            onClick={onOpenArcade}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-charcoal-700 transition-colors hover:bg-parchment-200/80 hover:text-terracotta-600"
          >
            Games
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 rounded-xl border border-parchment-300 bg-parchment-50/90 px-3 py-1.5 text-xs font-medium text-charcoal-700 shadow-sm transition hover:border-terracotta-500/50 hover:text-charcoal-900"
            aria-label="Open command palette"
          >
            <Search className="h-3.5 w-3.5 text-charcoal-400" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded bg-parchment-200 px-1.5 py-0.5 font-mono text-[10px] text-charcoal-700">
              ⌘K
            </kbd>
          </button>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-300 bg-parchment-50/90 px-3 py-1.5 text-xs font-medium text-charcoal-800 shadow-sm transition hover:border-charcoal-900 hover:bg-charcoal-900 hover:text-parchment-100"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-parchment-300 bg-parchment-50 p-2 text-charcoal-800 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-parchment-300/80 bg-parchment-100 px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-parchment-300/70 bg-parchment-50 px-3 py-2 text-sm font-medium text-charcoal-800"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTools();
              }}
              className="rounded-lg border border-parchment-300/70 bg-parchment-50 px-3 py-2 text-left text-sm font-medium text-terracotta-600"
            >
              Utility Tools
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenArcade();
              }}
              className="rounded-lg border border-parchment-300/70 bg-parchment-50 px-3 py-2 text-left text-sm font-medium text-terracotta-600"
            >
              Arcade Games
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
