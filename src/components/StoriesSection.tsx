"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { LifeStory, lifeStories } from "@/data/portfolio";

function StoryArtwork({ story }: { story: LifeStory }) {
  const { palette, motif } = story;

  return (
    <svg
      viewBox="0 0 480 340"
      className="h-full w-full rounded-2xl border border-parchment-300/80 shadow-inner"
      role="img"
      aria-label={story.title}
    >
      <defs>
        <linearGradient id={`sky-${story.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.paper} />
          <stop offset="100%" stopColor={palette.sky} />
        </linearGradient>
      </defs>

      {/* Watercolor Paper Base */}
      <rect width="480" height="340" fill={`url(#sky-${story.id})`} />

      {/* Soft Ink Wash Circles */}
      <circle cx="385" cy="78" r="46" fill={palette.accent} fillOpacity="0.18" />
      <circle cx="385" cy="78" r="24" fill={palette.accent} fillOpacity="0.45" />

      {/* Rolling Horizon Layers */}
      <path
        d="M0 245 Q120 195 250 232 T480 210 L480 340 L0 340 Z"
        fill={palette.hill}
        fillOpacity="0.45"
      />
      <path
        d="M0 278 Q160 248 310 276 T480 262 L480 340 L0 340 Z"
        fill={palette.hill}
        fillOpacity="0.85"
      />

      {/* Motif-specific ink sketch */}
      {motif === "studio" && (
        <g stroke="#18181B" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <rect x="110" y="130" width="120" height="80" rx="6" fill="#FAF7F2" fillOpacity="0.9" />
          <rect x="248" y="122" width="124" height="88" rx="6" fill="#FAF7F2" fillOpacity="0.9" />
          <line x1="126" y1="154" x2="195" y2="154" stroke={palette.accent} />
          <line x1="126" y1="170" x2="210" y2="170" />
          <line x1="126" y1="186" x2="176" y2="186" />
          <circle cx="284" cy="154" r="12" stroke={palette.accent} />
          <rect x="316" y="144" width="38" height="22" rx="4" />
          <line x1="296" y1="154" x2="316" y2="154" strokeDasharray="4 3" />
          <line x1="76" y1="226" x2="404" y2="226" />
        </g>
      )}

      {motif === "code" && (
        <g stroke="#18181B" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <rect x="115" y="108" width="250" height="136" rx="12" fill="#FAF7F2" fillOpacity="0.92" />
          <circle cx="136" cy="126" r="3.5" fill={palette.accent} stroke="none" />
          <circle cx="150" cy="126" r="3.5" fill="#4A6B50" stroke="none" />
          <circle cx="164" cy="126" r="3.5" fill="#71717A" stroke="none" />
          <path d="M150 172 L172 156 L150 142" stroke={palette.accent} strokeWidth="3" />
          <line x1="186" y1="172" x2="246" y2="172" strokeWidth="3" />
          <line x1="150" y1="198" x2="312" y2="198" strokeOpacity="0.45" />
          <line x1="150" y1="214" x2="275" y2="214" strokeOpacity="0.45" />
        </g>
      )}

      {motif === "coffee" && (
        <g stroke="#18181B" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <path d="M185 162 H285 V220 C285 244 265 256 235 256 C205 256 185 244 185 220 Z" fill="#FAF7F2" />
          <path d="M285 174 C312 174 312 214 285 214" />
          <ellipse cx="235" cy="162" rx="50" ry="10" fill={palette.accent} fillOpacity="0.8" />
          <path d="M214 142 Q208 124 220 112" stroke={palette.accent} />
          <path d="M238 138 Q232 118 244 106" stroke={palette.accent} />
          <path d="M260 144 Q256 128 266 118" stroke={palette.accent} />
        </g>
      )}

      {motif === "coast" && (
        <g stroke="#18181B" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M40 240 Q140 226 240 242 T440 236" stroke="#FAF7F2" strokeWidth="3" />
          <path d="M70 264 Q180 250 290 264 T430 258" stroke="#FAF7F2" strokeWidth="2.5" />
          <path d="M110 218 Q118 164 102 128" strokeWidth="3" />
          <path d="M102 128 Q76 118 60 132" stroke="#3A5A40" strokeWidth="2.5" />
          <path d="M102 128 Q84 106 110 98" stroke="#3A5A40" strokeWidth="2.5" />
          <path d="M102 128 Q132 114 142 134" stroke="#3A5A40" strokeWidth="2.5" />
        </g>
      )}

      {motif === "night" && (
        <g stroke="#18181B" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <rect x="130" y="122" width="220" height="122" rx="14" fill="#18181B" fillOpacity="0.9" />
          <circle cx="195" cy="182" r="22" stroke={palette.accent} strokeWidth="2.5" />
          <rect x="242" y="158" width="76" height="14" rx="4" fill={palette.accent} stroke="none" />
          <rect x="242" y="182" width="54" height="10" rx="4" fill="#B8C7B2" stroke="none" />
          <rect x="242" y="202" width="66" height="10" rx="4" fill="#FAF7F2" fillOpacity="0.6" stroke="none" />
        </g>
      )}
    </svg>
  );
}

export function StoriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = lifeStories[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev === 0 ? lifeStories.length - 1 : prev - 1));
  const handleNext = () =>
    setActiveIndex((prev) => (prev === lifeStories.length - 1 ? 0 : prev + 1));

  return (
    <section
      id="stories"
      className="mx-auto max-w-6xl border-t border-parchment-300/80 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="max-w-2xl">
        <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
          SECTION 03 // BEYOND CODE
        </div>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl lg:text-5xl">
          Life in{" "}
          <span className="font-serif font-normal italic text-terracotta-600">Watercolor</span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-charcoal-700">
          A visual log of the daily rituals, sketches, coffee resets, and coastal moments that
          shape how I build software.
        </p>
      </div>

      <div className="mt-10 grid gap-8 rounded-3xl border border-parchment-300 bg-parchment-50/90 p-5 shadow-editorial sm:p-8 lg:grid-cols-12">
        {/* Left Artwork + Counter */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div className="aspect-[480/340] w-full overflow-hidden rounded-2xl">
            <StoryArtwork story={current} />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="font-mono text-xs text-charcoal-600">
              Story <strong className="text-charcoal-900">{activeIndex + 1}</strong> of{" "}
              {lifeStories.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="rounded-xl border border-parchment-300 bg-parchment-100 p-2 text-charcoal-800 transition hover:border-charcoal-900"
                aria-label="Previous story"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl border border-parchment-300 bg-parchment-100 p-2 text-charcoal-800 transition hover:border-charcoal-900"
                aria-label="Next story"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Narrative + Selector */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-terracotta-100 px-3 py-1 font-mono text-[11px] font-semibold text-terracotta-700">
                {current.timeLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-parchment-300 bg-parchment-100 px-3 py-1 text-xs text-charcoal-700">
                <MapPin className="h-3 w-3 text-terracotta-600" />
                {current.location}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-bold text-charcoal-900">{current.title}</h3>
            <p className="mt-1 font-serif text-lg italic text-charcoal-500">{current.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-700 sm:text-base">
              {current.narrative}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-parchment-200/80 px-2.5 py-1 font-mono text-xs text-charcoal-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Clickable Story Index */}
          <div className="mt-6 space-y-2 border-t border-parchment-200 pt-4">
            {lifeStories.map((story, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition ${
                    active
                      ? "bg-charcoal-900 text-parchment-100"
                      : "hover:bg-parchment-200/70 text-charcoal-700"
                  }`}
                >
                  <span className="text-xs font-semibold">{story.title}</span>
                  <span className="font-mono text-[10px] opacity-75">{story.location}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
