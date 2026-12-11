import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertTriangle, ExternalLink, Eye, ListChecks, ShieldAlert, Wrench } from "lucide-react";
import { projectsData } from "@/data/projects";
import { buildBreadcrumbSchema, buildPageMetadata, withBasePath } from "@/lib/seo";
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
        {project.isPlaceholder ? (
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
            Illustrative Audit Scenario — Zero Fabricated Metrics
          </span>
        ) : (
          <span className="rounded-full border border-[var(--accent-signal)]/40 bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--accent-signal)]">
            Live Website Diagnostic Audit
          </span>
        )}
      </div>

      <h1 className="mt-3 font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
        {project.title}
      </h1>
      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-[var(--ink-secondary)]">
        <span>Client / Context: {project.clientType}</span>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline"
          >
            Audited Live URL
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]">
        <img
          src={withBasePath(project.screenshot)}
          alt={project.screenshotAlt}
          width={960}
          height={560}
          className="h-auto w-full object-cover"
        />
      </div>

      {/* Before / After Metadata Comparison */}
      <section className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Metadata &amp; Head Signal Comparison (Before vs. Recommended)
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
            <p className="font-mono text-xs font-semibold text-[var(--ink-secondary)]">
              Observed / Before
            </p>
            <p className="mt-2 text-sm font-semibold text-[var(--ink-primary)]">
              {project.metaOptimizationExample.beforeTitle}
            </p>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              {project.metaOptimizationExample.beforeDescription}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--accent-signal)]/50 bg-[var(--bg-canvas)] p-4">
            <p className="font-mono text-xs font-semibold text-[var(--accent-signal)]">
              Recommended / After
            </p>
            <p className="mt-2 text-sm font-semibold text-[var(--ink-primary)]">
              {project.metaOptimizationExample.afterTitle}
            </p>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              {project.metaOptimizationExample.afterDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Audit Steps Followed & Free Tools Used (when present) */}
      {(project.auditStepsFollowed || project.freeToolsUsed) && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {project.auditStepsFollowed && (
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <div className="flex items-center gap-2">
                <ListChecks className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                  Audit Steps Followed
                </h2>
              </div>
              <ol className="mt-4 space-y-3">
                {project.auditStepsFollowed.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                  >
                    <p className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                      {item.step}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {project.freeToolsUsed && (
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <div className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-[var(--accent-signal)]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                  Free Tools Used
                </h2>
              </div>
              <ul className="mt-4 space-y-3">
                {project.freeToolsUsed.map((entry) => (
                  <li
                    key={entry.tool}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                  >
                    <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                      {entry.tool}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {entry.usage}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* Black-Hat / Spam Policy Risks (when present) */}
      {project.blackHatAndSpamRisks && project.blackHatAndSpamRisks.length > 0 && (
        <section className="mt-8 rounded-2xl border border-[var(--status-warning)]/40 bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[var(--status-warning)]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Black-Hat, Gray-Hat &amp; Spam Policy Flaws Identified
            </h2>
          </div>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {project.blackHatAndSpamRisks.map((risk) => (
              <li key={risk}>{risk}</li>
            ))}
          </ul>
        </section>
      )}

      {/* E-E-A-T Evaluation (when present) */}
      {project.eeatEvaluation && (
        <section className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            E-E-A-T Evaluation (Experience, Expertise, Authoritativeness, Trustworthiness)
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              { label: "Experience", value: project.eeatEvaluation.experience },
              { label: "Expertise", value: project.eeatEvaluation.expertise },
              { label: "Authoritativeness", value: project.eeatEvaluation.authoritativeness },
              { label: "Trustworthiness", value: project.eeatEvaluation.trustworthiness },
            ].map((pillar) => (
              <div
                key={pillar.label}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  {pillar.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {pillar.value}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* UX & Visual Findings (when present) */}
      {project.uxAndVisualFindings && project.uxAndVisualFindings.length > 0 && (
        <section className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Observed UX, Layout &amp; Visual Hierarchy Flaws
            </h2>
          </div>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {project.uxAndVisualFindings.map((finding) => (
              <li key={finding}>{finding}</li>
            ))}
          </ul>
        </section>
      )}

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
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                3. Challenges &amp; Flaws Identified
              </h2>
            </div>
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
              9. Final Implementation Plan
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
            10. Verified Status &amp; Lessons Learned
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
