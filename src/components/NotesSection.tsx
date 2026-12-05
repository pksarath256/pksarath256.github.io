"use client";

import { useState } from "react";
import { BookOpen, Calendar, Clock, X } from "lucide-react";
import { EngineeringNote, engineeringNotes } from "@/data/portfolio";

export function NotesSection() {
  const [activeNote, setActiveNote] = useState<EngineeringNote | null>(null);

  return (
    <section
      id="notes"
      className="mx-auto max-w-6xl border-t border-parchment-300/80 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            Build Logs &amp; Field Notes
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl">
            Latest Engineering{" "}
            <span className="font-serif font-normal italic text-terracotta-600">Notes</span>
          </h2>
          <p className="mt-3 text-base text-charcoal-700">
            Deep dives into static web architecture, typed backend boundaries, and thoughtful UI
            systems.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {engineeringNotes.map((note) => (
          <article
            key={note.id}
            className="flex flex-col justify-between rounded-3xl border border-parchment-300 bg-parchment-50/90 p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-terracotta-500/50 hover:shadow-editorial"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-charcoal-500">
                <span className="font-mono font-semibold text-terracotta-600">
                  {note.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                  <Clock className="h-3 w-3" />
                  {note.readTime}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-bold leading-snug text-charcoal-900">
                {note.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-charcoal-700">{note.excerpt}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-parchment-200/80 px-2 py-0.5 font-mono text-[11px] text-charcoal-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-parchment-200 pt-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-charcoal-500">
                <Calendar className="h-3 w-3" />
                {note.date}
              </span>

              <button
                type="button"
                onClick={() => setActiveNote(note)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-parchment-200/70 px-3 py-1.5 text-xs font-semibold text-charcoal-900 transition hover:bg-charcoal-900 hover:text-parchment-100"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Read
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Note Reader Modal */}
      {activeNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-900/55 p-4 backdrop-blur-sm"
          onClick={() => setActiveNote(null)}
        >
          <article
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-parchment-300 bg-parchment-50 p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-parchment-200 pb-4">
              <div>
                <div className="flex items-center gap-3 font-mono text-[11px] text-terracotta-600">
                  <span>{activeNote.category}</span>
                  <span>•</span>
                  <span>{activeNote.readTime}</span>
                  <span>•</span>
                  <span>{activeNote.date}</span>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold leading-tight text-charcoal-900">
                  {activeNote.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveNote(null)}
                className="rounded-xl border border-parchment-300 bg-parchment-100 p-2 text-charcoal-700 hover:text-charcoal-900"
                aria-label="Close note"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-charcoal-800">
              {activeNote.content.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-parchment-200 pt-4">
              {activeNote.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-parchment-300 bg-parchment-100 px-2.5 py-1 font-mono text-xs text-charcoal-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
