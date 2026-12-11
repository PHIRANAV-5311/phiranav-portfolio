"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ExternalLink, FileText, Info } from "lucide-react";
import { projectsData } from "@/data/projects";
import { withBasePath } from "@/lib/seo";
import { useNudgePanelTransition } from "@/components/MotionEffects";

const categories = [
  "All",
  "Local Business SEO Audit",
  "Personal Portfolio Audit",
] as const;

export function ProjectsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const gridRef = useNudgePanelTransition(selectedCategory);

  const visibleProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                selectedCategory === cat
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--ink-primary)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="font-mono text-xs text-[var(--ink-muted)]">
          Showing {visibleProjects.length} of {projectsData.length} project showcases
        </p>
      </div>

      <div ref={gridRef} className="mt-8 grid gap-8 lg:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="card-3d-surface group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          >
            <div className="overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <img
                src={withBasePath(project.screenshot)}
                alt={project.screenshotAlt}
                width={960}
                height={560}
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                    {project.category}
                  </span>
                  {project.isPlaceholder ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                      <Info className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
                      Illustrative Audit
                    </span>
                  ) : (
                    <span className="rounded-full border border-[var(--accent-signal)]/40 bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-signal)]">
                      Live Site Audit
                    </span>
                  )}
                </div>
                <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                  {project.title}
                </h2>
                <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                  Client / Context: {project.clientType}
                </p>
                <p className="mt-3 text-sm text-[var(--ink-secondary)]">
                  {project.shortDescription}
                </p>

                <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <p className="text-xs font-semibold text-[var(--ink-primary)]">
                    Meta Title Optimization Example
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-[var(--ink-muted)]">
                    Before: {project.metaOptimizationExample.beforeTitle}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--accent-signal)]">
                    After: {project.metaOptimizationExample.afterTitle}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold text-[var(--ink-primary)]">
                    Key Technical &amp; On-Page Implementations
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-[var(--ink-secondary)]">
                    {project.technicalImplementations.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.toolsUsed.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-xs text-[var(--ink-secondary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--divider-subtle)] pt-4">
                <Link
                  href={`/case-studies/${project.slug}`}
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Read Case Study
                </Link>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    Visit Live Site
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    Live URL slot ready
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
