import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { BlogExplorer } from "@/components/BlogExplorer";

export const metadata = buildPageMetadata({
  title: "SEO, Technical Audits & AEO Insights India",
  description:
    "Original, practical guides covering Technical SEO, DevOps-to-SEO workflows, On-Page SEO, Website Optimization, and Answer Engine Optimization (AEO).",
  path: "/blog",
});

export default function BlogPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Insights", path: "/blog" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
          SEO, Technical Audits &amp; AEO Insights
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
          Practical, answer-first guides written in plain English for Indian founders, web
          builders, and digital marketing teams—covering Technical SEO, On-Page optimization,
          website performance, and Answer Engine Optimization (AEO).
        </p>
      </div>

      <div className="mt-10">
        <BlogExplorer />
      </div>
    </div>
  );
}
