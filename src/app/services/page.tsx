import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { servicesData } from "@/data/services";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { SeoProcessTimeline } from "@/components/SeoProcessTimeline";

export const metadata = buildPageMetadata({
  title: "SEO & Google Ads Services India | Technical, On-Page & AEO",
  description:
    "Explore Technical SEO audits, On-Page SEO, Off-Page strategy, SEO-friendly website development, and Google Ads services tailored for Indian businesses.",
  path: "/services",
});

export default function ServicesPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          Service Architecture
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
          SEO &amp; Digital Marketing Services Built on Technical Precision
        </h1>
        <p className="mt-4 rounded-xl border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]">
          <strong>Direct Answer:</strong> I provide Technical SEO audits, On-Page SEO optimization,
          SEO-friendly website development, foundational Off-Page link analysis, Answer Engine
          Optimization (AEO), and Google Search Ads setup for Indian businesses and professionals.
        </p>
      </div>

      {/* Service Offerings Grid */}
      <section aria-labelledby="offerings-heading" className="mt-10">
        <h2 id="offerings-heading" className="sr-only">
          Service Offerings
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {servicesData.map((service, idx) => (
            <article
              key={service.slug}
              className={`card-3d-surface flex flex-col justify-between rounded-2xl p-6 ${
                idx === 0
                  ? "glass-panel"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                    {service.experienceTier}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--ink-primary)]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-secondary)]">{service.aeoSummary}</p>

                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
                  {service.deliverables.slice(0, 4).map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--divider-subtle)] pt-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="btn-primary-glow rounded-xl px-4 py-2 text-xs font-semibold text-white"
                >
                  View {service.shortTitle} Details
                </Link>
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Discuss Scope
                </Link>
              </div>
            </article>
          ))}

          {/* AEO Dedicated Card */}
          <article className="card-3d-surface flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                AI Search Readiness
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-[var(--ink-primary)]">
                Answer Engine Optimization (AEO)
              </h3>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                Restructures key pages with 40–60 word direct answers, clean comparison tables,
                consistent entity identity, and validated JSON-LD for Google AI Overviews and
                Bing Copilot.
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
                <li>Question-based H2/H3 information architecture</li>
                <li>Direct answer summaries free of marketing fluff</li>
                <li>Schema.org entity and FAQ alignment</li>
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--divider-subtle)] pt-4">
              <Link
                href="/blog/what-is-answer-engine-optimization"
                className="btn-primary-glow inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
              >
                Explore AEO Guide
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="text-xs font-semibold text-[var(--accent-primary)] hover:underline"
              >
                Discuss Scope
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Connected 10-Step SEO Work Process */}
      <section aria-labelledby="process-heading" className="mt-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Workflow
          </p>
          <h2 id="process-heading" className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
            My 10-Step SEO Work Process
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-secondary)]">
            An organized, repeatable workflow from initial discovery to monthly Search Console
            monitoring.
          </p>
        </div>

        <div className="mt-8">
          <SeoProcessTimeline />
        </div>
      </section>
    </div>
  );
}
