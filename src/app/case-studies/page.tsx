import Link from "next/link";
import { projectsData } from "@/data/projects";
import { buildBreadcrumbSchema, buildPageMetadata, withBasePath } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildPageMetadata({
  title: "Technical & On-Page SEO Case Studies India",
  description:
    "Structured 10-part SEO case studies covering website requirements, challenges, keyword strategy, technical fixes, and verified lessons learned.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
          SEO Case Studies &amp; Implementation Breakdowns
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
          Every case study follows a transparent 10-step structure—from initial website
          requirements and identified technical challenges to metadata optimization, structural
          improvements, and verified lessons learned without fabricated traffic or ranking numbers.
        </p>
      </div>

      <div className="mt-10 space-y-6">
        {projectsData.map((project, index) => (
          <article
            key={project.slug}
            className="grid gap-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:grid-cols-12 lg:items-center"
          >
            <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] lg:col-span-5">
              <img
                src={withBasePath(project.screenshot)}
                alt={project.screenshotAlt}
                width={960}
                height={560}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  Case Study 0{index + 1}
                </span>
                <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-primary)]">
                  {project.category}
                </span>
                {project.isPlaceholder ? (
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-0.5 text-xs text-[var(--ink-secondary)]">
                    Illustrative Audit
                  </span>
                ) : (
                  <span className="rounded-full border border-[var(--accent-signal)]/40 bg-[var(--bg-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-signal)]">
                    Live Site Audit
                  </span>
                )}
              </div>

              <h2 className="mt-2.5 font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                {project.caseStudy.overview}
              </p>

              <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink-primary)]">Results &amp; Status:</strong>{" "}
                {project.verifiedResults}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/case-studies/${project.slug}`}
                  className="btn-primary-glow rounded-xl px-4 py-2 text-sm font-semibold text-white"
                >
                  Open Full 10-Step Case Study
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
