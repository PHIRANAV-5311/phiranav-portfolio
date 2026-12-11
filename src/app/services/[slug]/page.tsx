import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/services";
import { buildBreadcrumbSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return {};

  return buildPageMetadata({
    title: `${service.title} Services India`,
    description: service.aeoSummary.slice(0, 155),
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd
        data={[
          buildServiceSchema({
            title: service.title,
            description: service.aeoSummary,
            path: `/services/${service.slug}`,
          }),
          buildBreadcrumbSchema(breadcrumbs),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />

      <span className="inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
        {service.experienceTier}
      </span>

      <h1 className="mt-3 font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
        {service.title}
      </h1>
      <p className="mt-2 text-base font-medium text-[var(--ink-secondary)]">{service.tagline}</p>

      {/* AEO Direct Answer */}
      <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          What {service.title} Covers
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {service.aeoSummary}
        </p>
        <p className="mt-3 text-sm text-[var(--ink-primary)]">
          <strong>Best suited for:</strong> {service.idealFor}
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Key Deliverables
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-signal)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Technical SEO Approach &amp; Verification Checks
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {service.technicalApproach}
          </p>
          <h3 className="mt-5 font-display text-sm font-bold text-[var(--ink-primary)]">
            Verification Checklist
          </h3>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
            {service.auditChecklist.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        </section>
      </div>

      {service.faqs.length > 0 && (
        <section className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="border-t border-[var(--border-subtle)] pt-4 first:border-0 first:pt-0">
                <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="bg-closing-ambient mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#383D42] p-6 text-[#F5F5F5]">
        <div>
          <h2 className="font-display text-lg font-bold">
            Need help with {service.shortTitle}?
          </h2>
          <p className="mt-1 text-sm text-[#B8B8B8]">
            Share your website URL and goals for an honest, practical conversation.
          </p>
        </div>
        <Link
          href="/contact"
          className="btn-primary-glow rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
        >
          Discuss Your Project
        </Link>
      </div>
    </div>
  );
}
