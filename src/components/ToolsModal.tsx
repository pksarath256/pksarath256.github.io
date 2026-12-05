"use client";

import { useState } from "react";
import { Check, Copy, RefreshCw, Wrench, X } from "lucide-react";

type ToolId = "json" | "base64" | "sha256" | "uuid" | "case" | "timestamp";

interface ToolsModalProps {
  onClose: () => void;
}

export function ToolsModal({ onClose }: ToolsModalProps) {
  const [activeTool, setActiveTool] = useState<ToolId>("json");
  const [input, setInput] = useState('{"name":"Sarath","stack":["Next.js","TypeScript"]}');
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  async function runTool(mode?: "encode" | "decode" | "upper" | "lower" | "camel") {
    try {
      if (activeTool === "json") {
        const parsed = JSON.parse(input);
        setOutput(JSON.stringify(parsed, null, 2));
      } else if (activeTool === "base64") {
        if (mode === "decode") {
          setOutput(decodeURIComponent(escape(atob(input.trim()))));
        } else {
          setOutput(btoa(unescape(encodeURIComponent(input))));
        }
      } else if (activeTool === "sha256") {
        const data = new TextEncoder().encode(input);
        const hashBuffer = await crypto.subtle.digest("SHA-256", data);
        const hashHex = Array.from(new Uint8Array(hashBuffer))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        setOutput(hashHex);
      } else if (activeTool === "uuid") {
        const list = Array.from({ length: 5 }, () => crypto.randomUUID()).join("\n");
        setOutput(list);
      } else if (activeTool === "case") {
        if (mode === "upper") setOutput(input.toUpperCase());
        else if (mode === "lower") setOutput(input.toLowerCase());
        else {
          setOutput(
            input
              .toLowerCase()
              .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr: string) => chr.toUpperCase())
          );
        }
      } else if (activeTool === "timestamp") {
        const trimmed = input.trim();
        if (/^\d{10,13}$/.test(trimmed)) {
          const ms = trimmed.length === 10 ? Number(trimmed) * 1000 : Number(trimmed);
          setOutput(new Date(ms).toISOString());
        } else {
          const d = trimmed ? new Date(trimmed) : new Date();
          setOutput(
            `ISO:   ${d.toISOString()}\nUnix:  ${Math.floor(d.getTime() / 1000)}\nMillis:${d.getTime()}`
          );
        }
      }
    } catch (err) {
      setOutput(`Error: ${err instanceof Error ? err.message : "Invalid input"}`);
    }
  }

  async function copyOutput() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-900/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-parchment-300 bg-parchment-50 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-parchment-200 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-terracotta-100 p-2 text-terracotta-600">
              <Wrench className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-charcoal-900">
                Client-Side Utility Suite
              </h3>
              <p className="font-mono text-[11px] text-charcoal-500">
                Zero-upload browser tools • 100% local execution
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-parchment-300 bg-parchment-100 p-2 text-charcoal-700 hover:text-charcoal-900"
            aria-label="Close utility suite"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tool Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              { id: "json", label: "JSON Formatter" },
              { id: "base64", label: "Base64" },
              { id: "sha256", label: "SHA-256 Hash" },
              { id: "uuid", label: "UUID v4" },
              { id: "case", label: "Case Converter" },
              { id: "timestamp", label: "Timestamp" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTool(t.id);
                setOutput("");
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                activeTool === t.id
                  ? "bg-charcoal-900 text-parchment-100"
                  : "border border-parchment-300 bg-parchment-100 text-charcoal-700 hover:border-terracotta-500/50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Input / Output */}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-charcoal-500">
              Input
            </label>
            <textarea
              rows={8}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste text, JSON, or timestamp..."
              className="mt-1.5 w-full rounded-2xl border border-parchment-300 bg-parchment-100 p-3 font-mono text-xs text-charcoal-900 focus:border-terracotta-500 focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-charcoal-500">
                Output
              </label>
              {output && (
                <button
                  type="button"
                  onClick={copyOutput}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-terracotta-600"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              )}
            </div>
            <textarea
              rows={8}
              readOnly
              value={output}
              placeholder="Result appears here..."
              className="mt-1.5 w-full rounded-2xl border border-parchment-300 bg-charcoal-900 p-3 font-mono text-xs text-parchment-100 focus:outline-none"
            />
          </div>
        </div>

        {/* Action Bar */}
        <div className="mt-4 flex flex-wrap gap-2">
          {activeTool === "base64" ? (
            <>
              <button
                type="button"
                onClick={() => runTool("encode")}
                className="rounded-xl bg-terracotta-600 px-4 py-2 text-xs font-semibold text-parchment-50 hover:bg-terracotta-500"
              >
                Encode Base64
              </button>
              <button
                type="button"
                onClick={() => runTool("decode")}
                className="rounded-xl bg-charcoal-900 px-4 py-2 text-xs font-semibold text-parchment-100"
              >
                Decode Base64
              </button>
            </>
          ) : activeTool === "case" ? (
            <>
              <button
                type="button"
                onClick={() => runTool("upper")}
                className="rounded-xl bg-charcoal-900 px-3.5 py-2 text-xs font-semibold text-parchment-100"
              >
                UPPERCASE
              </button>
              <button
                type="button"
                onClick={() => runTool("lower")}
                className="rounded-xl bg-charcoal-900 px-3.5 py-2 text-xs font-semibold text-parchment-100"
              >
                lowercase
              </button>
              <button
                type="button"
                onClick={() => runTool("camel")}
                className="rounded-xl bg-terracotta-600 px-3.5 py-2 text-xs font-semibold text-parchment-50"
              >
                camelCase
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => runTool()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-terracotta-600 px-4 py-2 text-xs font-semibold text-parchment-50 hover:bg-terracotta-500"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Run Tool
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
