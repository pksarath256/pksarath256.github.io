"use client";

import { useState } from "react";
import {
  ArrowDown,
  Code2,
  Cpu,
  Github,
  Layers,
  MapPin,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { heroStats, heroZones, profile } from "@/data/portfolio";

interface HeroSectionProps {
  onOpenTools: () => void;
  onOpenPalette: () => void;
}

export function HeroSection({ onOpenTools, onOpenPalette }: HeroSectionProps) {
  const [activeZoneIndex, setActiveZoneIndex] = useState<number>(1);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [rigMode, setRigMode] = useState<"depth" | "blueprint">("depth");

  const activeZone = heroZones[activeZoneIndex];

  function handlePointerMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    if (relX < 0.33) setActiveZoneIndex(0);
    else if (relX < 0.67) setActiveZoneIndex(1);
    else setActiveZoneIndex(2);

    setTilt({
      x: (0.5 - relY) * 10,
      y: (relX - 0.5) * 12,
    });
  }

  function handlePointerLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Intro */}
        <div className="lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-parchment-300 bg-parchment-50/90 px-3.5 py-1.5 text-xs font-medium text-charcoal-700 shadow-sm">
            <span>👋</span>
            <span className="font-mono uppercase tracking-wider text-charcoal-900">
              Hi, I&apos;m
            </span>
            <span className="text-parchment-400">•</span>
            <span className="inline-flex items-center gap-1 text-terracotta-600">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </div>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-charcoal-900 sm:text-6xl lg:text-7xl">
            {profile.firstName}{" "}
            <span className="font-serif font-normal italic text-terracotta-600">
              {profile.lastName}
            </span>
          </h1>

          <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-500 sm:text-sm">
            {profile.roleShort}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal-700 sm:text-lg">
            {profile.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#engineering"
              className="inline-flex items-center gap-2 rounded-xl bg-charcoal-900 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-parchment-100 shadow-sm transition hover:bg-terracotta-600"
            >
              Explore Portfolio
              <ArrowDown className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={onOpenTools}
              className="inline-flex items-center gap-2 rounded-xl border border-parchment-300 bg-parchment-50 px-4 py-3 text-xs font-semibold text-charcoal-900 shadow-sm transition hover:border-terracotta-500/60 hover:bg-terracotta-50/60"
            >
              <Wrench className="h-3.5 w-3.5 text-terracotta-600" />
              Utility Suite
              <span className="rounded-md bg-parchment-200 px-1.5 py-0.5 font-mono text-[10px]">
                6
              </span>
            </button>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-parchment-300 bg-parchment-50 px-4 py-3 text-xs font-semibold text-charcoal-800 shadow-sm transition hover:border-charcoal-900"
            >
              <Github className="h-3.5 w-3.5" />@{profile.handle}
            </a>
          </div>

          {/* Highlight Strip */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {heroStats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-parchment-300/90 bg-parchment-50/85 p-3.5 shadow-sm"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-charcoal-400">
                  {item.label}
                </div>
                <div className="mt-1 text-sm font-semibold text-charcoal-900">{item.value}</div>
              </div>
            ))}
          </div>

          {/* Quick Command Prompt Hint */}
          <button
            type="button"
            onClick={onOpenPalette}
            className="mt-5 inline-flex items-center gap-2 text-xs text-charcoal-500 transition hover:text-terracotta-600"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>
              Zero-backend static site • Press{" "}
              <kbd className="rounded border border-parchment-300 bg-parchment-200 px-1.5 py-0.5 font-mono text-[10px] text-charcoal-800">
                ⌘K
              </kbd>{" "}
              to jump anywhere
            </span>
          </button>
        </div>

        {/* Right Interactive 2.5D Studio Rig */}
        <div className="lg:col-span-6">
          <div
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
            className="relative overflow-hidden rounded-3xl border border-parchment-300 bg-parchment-50/90 p-5 shadow-editorial transition-shadow hover:shadow-editorial-hover sm:p-6"
          >
            {/* Top Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-parchment-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-terracotta-500 animate-pulse-dot" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-charcoal-700">
                  {activeZone.badge}
                </span>
              </div>

              <div className="inline-flex rounded-xl border border-parchment-300 bg-parchment-100 p-0.5 text-[11px] font-medium">
                <button
                  type="button"
                  onClick={() => setRigMode("depth")}
                  className={`rounded-lg px-2.5 py-1 transition ${
                    rigMode === "depth"
                      ? "bg-charcoal-900 text-parchment-100"
                      : "text-charcoal-600 hover:text-charcoal-900"
                  }`}
                >
                  2.5D Depth Rig
                </button>
                <button
                  type="button"
                  onClick={() => setRigMode("blueprint")}
                  className={`rounded-lg px-2.5 py-1 transition ${
                    rigMode === "blueprint"
                      ? "bg-charcoal-900 text-parchment-100"
                      : "text-charcoal-600 hover:text-charcoal-900"
                  }`}
                >
                  Blueprint Grid
                </button>
              </div>
            </div>

            {/* Interactive Stage */}
            <div
              className={`relative mt-4 flex h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-parchment-300/80 p-5 sm:h-[360px] ${
                rigMode === "blueprint" ? "paper-grid bg-sage-50/70" : "bg-parchment-200/55"
              }`}
              style={{
                perspective: "900px",
              }}
            >
              {/* Floating Quote Bubble */}
              <div
                className="relative z-10 max-w-xs rounded-2xl border border-parchment-300 bg-parchment-50/95 px-4 py-3 shadow-sm transition-transform duration-200"
                style={{
                  transform: `rotateX(${tilt.x * 0.5}deg) rotateY(${tilt.y * 0.5}deg) translateZ(18px)`,
                }}
              >
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-terracotta-600">
                  <Sparkles className="h-3 w-3" />
                  <span>{activeZone.label} Active</span>
                </div>
                <p className="mt-1 text-sm font-medium text-charcoal-900">
                  &ldquo;{activeZone.quote}&rdquo;
                </p>
              </div>

              {/* Stylized 2.5D Layered Desk & Developer Rig Illustration */}
              <div
                className="relative mx-auto my-auto flex w-full max-w-sm items-center justify-center transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }}
              >
                <svg
                  viewBox="0 0 360 190"
                  className="h-44 w-full drop-shadow-sm sm:h-48"
                  aria-hidden="true"
                >
                  {/* Warm Studio Backdrop Halo */}
                  <circle
                    cx={activeZoneIndex === 0 ? 115 : activeZoneIndex === 1 ? 180 : 245}
                    cy="88"
                    r="64"
                    fill={
                      activeZoneIndex === 0
                        ? "#DCE3D8"
                        : activeZoneIndex === 1
                        ? "#F3EDE2"
                        : "#F9E7DF"
                    }
                    className="transition-all duration-300"
                  />

                  {/* Dual Monitors */}
                  <rect
                    x="74"
                    y="34"
                    width="96"
                    height="64"
                    rx="8"
                    fill="#18181B"
                    stroke="#3F3F46"
                    strokeWidth="2"
                  />
                  <rect
                    x="184"
                    y="28"
                    width="104"
                    height="70"
                    rx="8"
                    fill="#18181B"
                    stroke={activeZoneIndex === 2 ? "#C85A32" : "#3F3F46"}
                    strokeWidth="2"
                  />

                  {/* Code Lines on Left Monitor */}
                  <rect x="86" y="48" width="44" height="5" rx="2.5" fill="#B8C7B2" />
                  <rect x="86" y="59" width="66" height="4" rx="2" fill="#52525B" />
                  <rect x="94" y="69" width="52" height="4" rx="2" fill="#DC6C43" />
                  <rect x="86" y="79" width="60" height="4" rx="2" fill="#52525B" />

                  {/* Architecture Diagram on Right Monitor */}
                  <rect
                    x="198"
                    y="42"
                    width="24"
                    height="16"
                    rx="4"
                    fill="#C85A32"
                    fillOpacity="0.9"
                  />
                  <rect
                    x="248"
                    y="42"
                    width="26"
                    height="16"
                    rx="4"
                    fill="#4A6B50"
                    fillOpacity="0.9"
                  />
                  <path d="M222 50 H248" stroke="#FAF7F2" strokeWidth="2" strokeDasharray="3 3" />
                  <rect x="202" y="70" width="68" height="14" rx="4" fill="#27272A" />
                  <rect x="208" y="75" width="38" height="4" rx="2" fill="#FAF7F2" />

                  {/* Monitor Stands */}
                  <rect x="116" y="98" width="12" height="18" fill="#3F3F46" />
                  <rect x="230" y="98" width="12" height="18" fill="#3F3F46" />

                  {/* Desk Surface */}
                  <rect
                    x="32"
                    y="116"
                    width="296"
                    height="14"
                    rx="7"
                    fill="#D5C8B4"
                    stroke="#18181B"
                    strokeOpacity="0.12"
                  />

                  {/* Coffee Mug */}
                  <rect x="56" y="96" width="18" height="20" rx="4" fill="#C85A32" />
                  <path
                    d="M74 101 C80 101, 80 111, 74 111"
                    stroke="#C85A32"
                    strokeWidth="2.5"
                    fill="none"
                  />

                  {/* Notebook & Pen */}
                  <rect x="286" y="106" width="28" height="10" rx="2" fill="#FAF7F2" stroke="#18181B" strokeOpacity="0.2" />

                  {/* Keyboard */}
                  <rect x="142" y="110" width="76" height="6" rx="3" fill="#27272A" />

                  {/* Plant Pot */}
                  <rect x="38" y="142" width="22" height="24" rx="5" fill="#4A6B50" />
                  <circle cx="49" cy="136" r="10" fill="#B8C7B2" />
                </svg>
              </div>

              {/* Live Status Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-parchment-300/90 bg-parchment-50/90 px-3.5 py-2 text-xs">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] text-charcoal-700">
                  {activeZoneIndex === 0 && <Layers className="h-3.5 w-3.5 text-sage-600" />}
                  {activeZoneIndex === 1 && <Code2 className="h-3.5 w-3.5 text-charcoal-900" />}
                  {activeZoneIndex === 2 && <Cpu className="h-3.5 w-3.5 text-terracotta-600" />}
                  {activeZone.status}
                </span>
                <span className="font-mono text-[10px] text-charcoal-400">
                  Move cursor or tap zones
                </span>
              </div>
            </div>

            {/* Interactive Zone Selector */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {heroZones.map((zone, idx) => {
                const isActive = idx === activeZoneIndex;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveZoneIndex(idx)}
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      isActive
                        ? "border-charcoal-900 bg-charcoal-900 text-parchment-100"
                        : "border-parchment-300 bg-parchment-100/70 text-charcoal-700 hover:border-terracotta-500/50"
                    }`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                      {zone.range}
                    </div>
                    <div className="text-xs font-semibold">{zone.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
