"use client";

import React, { useState } from "react";
import { skillCategories, toolsShowcase, type ExperienceLevel } from "@/data/skills";
import { useNudgePanelTransition } from "@/components/MotionEffects";

const badgeStyles: Record<ExperienceLevel, string> = {
  "Practical Experience":
    "bg-[var(--accent-soft)] text-[var(--accent-primary)] border-[var(--accent-primary)]/30",
  Familiar:
    "bg-[var(--bg-muted)] text-[var(--ink-primary)] border-[var(--border-subtle)]",
  "Currently Learning":
    "bg-transparent text-[var(--ink-secondary)] border-[var(--border-subtle)]",
};

const toolLevelStyles: Record<"Experienced" | "Familiar" | "Currently Learning", string> = {
  Experienced: badgeStyles["Practical Experience"],
  Familiar: badgeStyles["Familiar"],
  "Currently Learning": badgeStyles["Currently Learning"],
};

export function SkillsExplorer() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(skillCategories[0].id);
  const [toolFilter, setToolFilter] = useState<string>("All");
  const panelRef = useNudgePanelTransition(activeCategoryId);

  const activeCategory =
    skillCategories.find((c) => c.id === activeCategoryId) ?? skillCategories[0];

  const toolCategories = [
    "All",
    "SEO and Analytics",
    "Digital Marketing & CMS",
    "Development and DevOps",
  ] as const;

  const filteredTools =
    toolFilter === "All"
      ? toolsShowcase
      : toolsShowcase.filter((t) => t.category === toolFilter);

  return (
    <div className="space-y-16">
      <div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          {skillCategories.map((cat) => {
            const active = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--ink-primary)]"
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        <div ref={panelRef} role="tabpanel" className="mt-6">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                {activeCategory.title} — {activeCategory.subtitle}
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">{activeCategory.summary}</p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {activeCategory.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="card-3d-surface flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                        {skill.name}
                      </h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${badgeStyles[skill.level]}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[var(--ink-secondary)]">{skill.description}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {skill.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-xs text-[var(--ink-secondary)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="tools-heading">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 id="tools-heading" className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              Tools &amp; Technologies
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-secondary)]">
              Transparent tool familiarity across SEO, digital marketing, and DevOps workflows. No
              exaggerated percentages or unverified certifications.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {toolCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setToolFilter(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  toolFilter === cat
                    ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <div
              key={tool.name}
              className="card-3d-surface rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                    {tool.name}
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">{tool.category}</p>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${toolLevelStyles[tool.level]}`}
                >
                  {tool.level}
                </span>
              </div>
              <p className="mt-3 text-sm text-[var(--ink-secondary)]">{tool.purpose}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
