"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogArticles, blogCategories, type BlogCategory } from "@/data/blog";
import { useNudgePanelTransition } from "@/components/MotionEffects";

export function BlogExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");
  const listRef = useNudgePanelTransition(selectedCategory);

  const activeCategories = blogCategories.filter((category) =>
    blogArticles.some((a) => a.category === category)
  );

  const filtered =
    selectedCategory === "All"
      ? blogArticles
      : blogArticles.filter((a) => a.category === selectedCategory);

  const featuredArticle = selectedCategory === "All" ? filtered[0] : null;
  const gridArticles = featuredArticle ? filtered.slice(1) : filtered;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            selectedCategory === "All"
              ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
              : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--ink-primary)]"
          }`}
        >
          All Topics ({blogArticles.length})
        </button>

        {activeCategories.map((category) => {
          const count = blogArticles.filter((a) => a.category === category).length;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                selectedCategory === category
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--ink-primary)]"
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      <div ref={listRef} className="mt-8 space-y-6">
        {featuredArticle && (
          <article className="glass-panel card-3d-surface rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                  Featured Guide • {featuredArticle.category}
                </span>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {featuredArticle.readingTime}
                </span>
              </div>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                {featuredArticle.publishedDate}
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
              <Link
                href={`/blog/${featuredArticle.slug}`}
                className="transition-colors hover:text-[var(--accent-primary)]"
              >
                {featuredArticle.title}
              </Link>
            </h2>

            <p className="prose-measure mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
              {featuredArticle.directAnswer}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--divider-subtle)] pt-4 text-xs">
              <span className="font-mono text-[var(--ink-muted)]">
                Intent: {featuredArticle.searchIntent}
              </span>
              <Link
                href={`/blog/${featuredArticle.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline"
              >
                Read More
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {gridArticles.map((article) => (
            <article
              key={article.slug}
              className="card-3d-surface flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                    {article.category}
                  </span>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    {article.readingTime}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-xl font-bold text-[var(--ink-primary)]">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="transition-colors hover:text-[var(--accent-primary)]"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {article.directAnswer}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--divider-subtle)] pt-4 text-xs">
                <span className="font-mono text-[var(--ink-muted)]">
                  {article.publishedDate}
                </span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Read More
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
