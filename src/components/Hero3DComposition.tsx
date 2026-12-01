"use client";

import React, { useEffect, useRef, useState } from "react";
import { Activity, CheckCircle2, Globe, Lock, Search, Sparkles } from "lucide-react";

export function Hero3DComposition() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [interactiveEnabled, setInteractiveEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (min-width: 1024px)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setInteractiveEnabled(canHover && !reducedMotion);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactiveEnabled || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 7).toFixed(2)),
      ry: Number((px * 9).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
      className="relative mx-auto w-full max-w-lg py-4 lg:py-6"
      style={{ perspective: "1200px" }}
    >
      {/* Decorative Burnt-Orange Ambient Glow & Technical Grid */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-full opacity-55 blur-3xl dark:opacity-75"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, var(--orange-glow) 0%, transparent 68%)",
        }}
      />

      {/* 3D Transformed Stage (desktop tilt; flat on mobile/reduced-motion) */}
      <div
        className="relative min-w-0 max-w-full space-y-4 transition-transform duration-300 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: interactiveEnabled
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : "none",
        }}
      >
        {/* Layer 1: Floating 3D Search Interface Bar */}
        <div
          className="glass-panel min-w-0 overflow-hidden rounded-2xl p-4"
          style={{ transform: interactiveEnabled ? "translateZ(26px)" : "none" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-[var(--ink-secondary)]">
              <Lock className="h-3 w-3 shrink-0 text-[var(--accent-signal)]" />
              <span className="truncate">https://search-ready-architecture.in</span>
            </span>
            <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
              Illustrative UI Model
            </span>
          </div>

          <div className="mt-3 flex min-w-0 items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 px-3.5 py-2.5">
            <Search className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
            <span className="min-w-0 flex-1 truncate font-mono text-xs text-[var(--ink-primary)]">
              technical seo specialist india • devops performance
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {["Technical SEO", "AEO Direct Answers", "Core Web Vitals", "Schema JSON-LD"].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-2 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        {/* Layer 2: Central SEO Analytics & Organic Growth Curve Visualization */}
        <div
          className="glass-panel relative overflow-hidden rounded-2xl p-5"
          style={{ transform: interactiveEnabled ? "translateZ(42px)" : "none" }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                <Activity className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  Search Visibility &amp; Crawl Model
                </p>
                <p className="font-mono text-[10px] text-[var(--ink-muted)]">
                  Sample Design Visualization (Fictional Curve)
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[10px] text-[var(--accent-signal)]">
              <Globe className="h-3 w-3" />
              en-IN
            </span>
          </div>

          {/* Custom Vector Analytics Curve + Connected Nodes */}
          <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 p-3">
            <svg viewBox="0 0 360 120" className="h-28 w-full">
              <defs>
                <linearGradient id="heroCurveStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--accent-primary)" />
                  <stop offset="100%" stopColor="var(--accent-secondary)" />
                </linearGradient>
                <linearGradient id="heroCurveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="var(--border-subtle)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7">
                <line x1="0" y1="24" x2="360" y2="24" />
                <line x1="0" y1="56" x2="360" y2="56" />
                <line x1="0" y1="88" x2="360" y2="88" />
              </g>
              <path
                d="M 10 98 C 58 92, 82 78, 126 68 C 170 58, 200 62, 244 38 C 280 18, 316 18, 350 12 L 350 112 L 10 112 Z"
                fill="url(#heroCurveFill)"
              />
              <path
                d="M 10 98 C 58 92, 82 78, 126 68 C 170 58, 200 62, 244 38 C 280 18, 316 18, 350 12"
                fill="none"
                stroke="url(#heroCurveStroke)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {[
                { cx: 10, cy: 98 },
                { cx: 126, cy: 68 },
                { cx: 244, cy: 38 },
                { cx: 350, cy: 12 },
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.cx} cy={pt.cy} r="6" fill="var(--accent-primary)" opacity="0.25" />
                  <circle cx={pt.cx} cy={pt.cy} r="3.5" fill="var(--accent-primary)" />
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Layer 3: Technical Audit Card + AEO Signal Split */}
        <div
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          style={{ transform: interactiveEnabled ? "translateZ(20px)" : "none" }}
        >
          <div className="glass-panel rounded-2xl p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
              Technical Audit Checks
            </p>
            <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[var(--ink-primary)]">
              {["sitemap.xml + robots", "Canonical Hygiene", "LCP / INP / CLS"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-signal)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-4">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)]">
              <Sparkles className="h-3 w-3 text-[var(--accent-primary)]" />
              AEO &amp; Entity Layer
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
              Direct-answer passages paired with validated{" "}
              <span className="font-mono text-[var(--ink-primary)]">Person</span>,{" "}
              <span className="font-mono text-[var(--ink-primary)]">Service</span> &amp;{" "}
              <span className="font-mono text-[var(--ink-primary)]">Article</span> schema.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
