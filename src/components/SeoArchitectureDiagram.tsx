"use client";

import React, { useState } from "react";
import { Layers, Search, Server, Sparkles } from "lucide-react";

interface ArchitectureLayer {
  id: "foundation" | "technical" | "aeo";
  label: string;
  title: string;
  summary: string;
  signals: string[];
}

const layers: ArchitectureLayer[] = [
  {
    id: "foundation",
    label: "Layer 01",
    title: "Web Architecture & Speed",
    summary: "Clean static HTML delivery, fast server response, responsive layouts, and lightweight assets.",
    signals: ["Semantic HTML5", "Fast TTFB & Mobile Load", "Zero Console Errors"],
  },
  {
    id: "technical",
    label: "Layer 02",
    title: "Technical & On-Page SEO",
    summary: "Crawlable links, XML sitemaps, canonical hygiene, semantic H1–H3 outlines, and Core Web Vitals.",
    signals: ["robots.txt + sitemap.xml", "LCP / INP / CLS", "Intent-Mapped Metadata"],
  },
  {
    id: "aeo",
    label: "Layer 03",
    title: "Search & Answer Engine Visibility",
    summary: "Direct-answer passages, consistent Person & Service entities, and validated JSON-LD schema.",
    signals: ["40–60w Direct Answers", "Person & Service Schema", "AI Overview Readiness"],
  },
];

export function SeoArchitectureDiagram() {
  const [activeId, setActiveId] = useState<ArchitectureLayer["id"]>("technical");
  const activeLayer = layers.find((l) => l.id === activeId) ?? layers[1];

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--ink-primary)]">
            SEO &amp; AEO Visibility Stack
          </p>
          <p className="text-xs text-[var(--ink-secondary)]">
            Select a layer to inspect how clean web structure supports SEO &amp; AEO
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--accent-primary)]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Interactive Model
        </span>
      </div>

      <div className="mt-4 space-y-2.5" role="tablist" aria-label="SEO Architecture Layers">
        {layers.map((layer) => {
          const selected = layer.id === activeId;
          const Icon =
            layer.id === "foundation" ? Server : layer.id === "technical" ? Layers : Search;

          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(layer.id)}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                selected
                  ? "border-[var(--accent-primary)] bg-[var(--accent-soft)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-muted)]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    selected
                      ? "bg-[var(--accent-primary)] text-white dark:text-slate-950"
                      : "bg-[var(--bg-muted)] text-[var(--ink-secondary)]"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-mono text-[11px] text-[var(--ink-secondary)]">
                    {layer.label}
                  </span>
                  <span className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                    {layer.title}
                  </span>
                </div>
              </div>
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                  selected ? "bg-[var(--accent-signal)]" : "bg-[var(--border-subtle)]"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-4"
      >
        <p className="text-sm font-medium text-[var(--ink-primary)]">{activeLayer.title}</p>
        <p className="mt-1 text-sm text-[var(--ink-secondary)]">{activeLayer.summary}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {activeLayer.signals.map((sig) => (
            <span
              key={sig}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--ink-primary)]"
            >
              {sig}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
