import Link from "next/link";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";

export const metadata = buildPageMetadata({
  title: "SEO Portfolio Projects | Search-Optimized Websites Built",
  description:
    "Review SEO-optimized portfolio websites and technical implementations covering site structure, metadata, Core Web Vitals, and schema markup.",
  path: "/projects",
});

export default function ProjectsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
          SEO-Optimized Portfolio Websites &amp; Practical Projects
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
          These showcases demonstrate how I structure SEO-friendly portfolio websites—covering
          clean URL hierarchy, metadata optimization, Core Web Vitals awareness, and schema markup.
          Editable placeholder showcases are marked clearly so no metrics or client outcomes are
          ever fabricated.
        </p>
      </div>

      <div className="mt-10">
        <ProjectsShowcase />
      </div>

      <div className="mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Need an SEO-friendly portfolio or technical audit?
          </h2>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Explore the full 10-section case studies or reach out directly to discuss your site.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 sm:mt-0">
          <Link
            href="/case-studies"
            className="rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
          >
            View Case Studies
          </Link>
          <Link
            href="/contact"
            className="btn-primary-glow rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
          >
            Let&apos;s Connect
          </Link>
        </div>
      </div>
    </div>
  );
}
