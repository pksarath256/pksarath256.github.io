"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin, Send, Sparkles, Terminal } from "lucide-react";
import { profile } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Collaboration / Indie Build");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 10) return;

    const subject = encodeURIComponent(`[${topic}] Message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\nTopic: ${topic}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-parchment-300/80 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Info */}
        <div className="lg:col-span-5">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            COLLABORATE &amp; CONNECT
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl">
            Let&apos;s build something{" "}
            <span className="font-serif font-normal italic text-terracotta-600">
              remarkable together.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-700">
            Whether you want to discuss scalable full-stack architectures, collaborate on an
            open-source project, or just say hello—my inbox is always open.
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 rounded-2xl border border-parchment-300 bg-parchment-50 px-4 py-3 text-sm text-charcoal-800">
              <MapPin className="h-4 w-4 shrink-0 text-terracotta-600" />
              <span>{profile.location}</span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-parchment-300 bg-parchment-50 px-4 py-3 text-sm text-charcoal-800">
              <Sparkles className="h-4 w-4 shrink-0 text-sage-600" />
              <span>{profile.availability}</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-parchment-300 bg-parchment-50 px-4 py-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-charcoal-900 hover:text-terracotta-600 sm:text-sm"
              >
                <Mail className="h-4 w-4 text-terracotta-600" />
                {profile.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-300 bg-parchment-100 px-3 py-1.5 text-xs font-semibold text-charcoal-800 transition hover:border-charcoal-900"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-sage-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Terminal Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-3xl border border-charcoal-800 bg-charcoal-900 p-6 text-parchment-100 shadow-editorial sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-charcoal-700 pb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-parchment-300">
                <Terminal className="h-4 w-4 text-terracotta-500" />
                <span>terminal // indie-connect.sh</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-terracotta-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-sage-600" />
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-xs text-parchment-300">{"// Name *"}</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-charcoal-700 bg-charcoal-800 px-3.5 py-2.5 text-sm text-parchment-100 placeholder:text-charcoal-400 focus:border-terracotta-500 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="font-mono text-xs text-parchment-300">{"// Email *"}</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full rounded-xl border border-charcoal-700 bg-charcoal-800 px-3.5 py-2.5 text-sm text-parchment-100 placeholder:text-charcoal-400 focus:border-terracotta-500 focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="font-mono text-xs text-parchment-300">{"// Topic"}</span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-charcoal-700 bg-charcoal-800 px-3.5 py-2.5 text-sm text-parchment-100 focus:border-terracotta-500 focus:outline-none"
              >
                <option>Collaboration / Indie Build</option>
                <option>Freelance / Consulting</option>
                <option>Engineering Role</option>
                <option>Say Hello</option>
              </select>
            </label>

            <label className="mt-4 block">
              <span className="font-mono text-xs text-parchment-300">
                {"// Message (min 10 chars) *"}
              </span>
              <textarea
                required
                minLength={10}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what you're building or exploring..."
                className="mt-1.5 w-full rounded-xl border border-charcoal-700 bg-charcoal-800 px-3.5 py-2.5 text-sm text-parchment-100 placeholder:text-charcoal-400 focus:border-terracotta-500 focus:outline-none"
              />
            </label>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-terracotta-600 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-parchment-50 transition hover:bg-terracotta-500"
              >
                <Send className="h-3.5 w-3.5" />
                Transmit Dispatch →
              </button>

              {sentNotice && (
                <span className="font-mono text-xs text-sage-300">
                  Opening your email client with pre-filled dispatch...
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
