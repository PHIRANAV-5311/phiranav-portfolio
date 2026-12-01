import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projectsData } from "@/data/projects";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return {};

  return buildPageMetadata({
    title: `${project.title} | SEO Case Study`,
    description: project.caseStudy.overview.slice(0, 155),
    path: `/case-studies/${project.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
    { name: project.title, path: `/case-studies/${project.slug}` },
  ];

  const cs = project.caseStudy;

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
          {project.category}
        </span>
        {project.isPlaceholder && (
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
            Editable Case Study Template — Replace with Verified Data
          </span>
        )}
      </div>

      <h1 className="mt-3 font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
        {project.title}
      </h1>
      <p className="mt-2 text-sm text-[var(--ink-secondary)]">
        Client / Context: {project.clientType}
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]">
        <img
          src={project.screenshot}
          alt={project.screenshotAlt}
          width={960}
          height={560}
          className="h-auto w-full object-cover"
        />
      </div>

      {/* Before / After Metadata Comparison */}
      <section className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Visual Metadata Comparison (Before vs. After)
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
            <p className="font-mono text-xs font-semibold text-[var(--ink-secondary)]">Before</p>
            <p className="mt-2 text-sm font-semibold text-[var(--ink-primary)]">
              {project.metaOptimizationExample.beforeTitle}
            </p>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              {project.metaOptimizationExample.beforeDescription}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--accent-signal)]/50 bg-[var(--bg-canvas)] p-4">
            <p className="font-mono text-xs font-semibold text-[var(--accent-signal)]">After</p>
            <p className="mt-2 text-sm font-semibold text-[var(--ink-primary)]">
              {project.metaOptimizationExample.afterTitle}
            </p>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              {project.metaOptimizationExample.afterDescription}
            </p>
          </div>
        </div>
      </section>

      {/* 10-Section Case Study Breakdown */}
      <div className="mt-8 grid gap-6">
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            1. Project Overview
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">{cs.overview}</p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              2. Initial Website Requirements
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
              {cs.initialRequirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              3. Challenges Identified
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
              {cs.challengesIdentified.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              4. SEO Analysis
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {cs.seoAnalysis}
            </p>
          </section>

          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              5. Keyword Strategy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {cs.keywordStrategy}
            </p>
          </section>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              6. On-Page SEO Work
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
              {cs.onPageWork.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              7. Technical SEO Improvements
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
              {cs.technicalImprovements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              8. Website Optimization
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
              {cs.websiteOptimization.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              9. Final Implementation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {cs.finalImplementation}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.toolsUsed.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md bg-[var(--bg-muted)] px-2.5 py-0.5 font-mono text-xs text-[var(--ink-primary)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            10. Verified Results &amp; Lessons Learned
          </h2>
          <p className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--ink-primary)]">
            {project.verifiedResults}
          </p>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
            {cs.verifiedOutcomesAndLessons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap justify-between gap-4">
        <Link
          href="/case-studies"
          className="rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
        >
          Back to Case Studies
        </Link>
        <Link
          href="/contact"
          className="btn-primary-glow rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
        >
          Discuss a Similar Project
        </Link>
      </div>
    </article>
  );
}
