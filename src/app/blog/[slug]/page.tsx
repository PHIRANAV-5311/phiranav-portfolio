import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogArticles } from "@/data/blog";
import { siteConfig } from "@/data/site";
import { buildArticleSchema, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return {};

  return buildPageMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}`,
    type: "article",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Insights", path: "/blog" },
    { name: article.title, path: `/blog/${article.slug}` },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd
        data={[
          buildArticleSchema({
            title: article.title,
            description: article.metaDescription,
            path: `/blog/${article.slug}`,
            publishedDate: article.publishedDate,
            updatedDate: article.updatedDate,
          }),
          buildBreadcrumbSchema(breadcrumbs),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="flex flex-wrap items-center gap-2.5 text-xs">
        <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-semibold text-[var(--accent-primary)]">
          {article.category}
        </span>
        <span className="text-[var(--ink-secondary)]">{article.readingTime}</span>
        <span className="text-[var(--ink-secondary)]">Author: {siteConfig.name}</span>
      </div>

      <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[var(--ink-primary)] sm:text-4xl">
        {article.title}
      </h1>

      <p className="mt-2 text-xs text-[var(--ink-secondary)]">
        Publish status: {article.publishedDate} ({article.reviewStatus})
      </p>

      {/* AEO Direct Answer Box */}
      <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--accent-soft)] p-6">
        <h2 className="font-display text-sm font-bold text-[var(--accent-primary)]">
          Direct Answer
        </h2>
        <p className="mt-2 text-base leading-relaxed text-[var(--ink-primary)]">
          {article.directAnswer}
        </p>
      </div>

      <div className="prose-measure mt-8 space-y-8">
        <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
          {article.introduction}
        </p>

        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3 text-base leading-relaxed text-[var(--ink-secondary)]">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}

            {section.codeSnippet && (
              <div className="mt-4 overflow-x-auto rounded-xl border border-[#383D42] bg-[#171717] p-4 text-xs text-[#F5F5F5]">
                <p className="mb-2 font-mono text-[11px] text-[#FF7733]">
                  {section.codeSnippet.label}
                </p>
                <pre className="font-mono leading-relaxed">{section.codeSnippet.code}</pre>
              </div>
            )}
          </section>
        ))}
      </div>

      <aside className="mt-12 grid gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:grid-cols-2">
        <div>
          <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">
            Related Portfolio Pages
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {article.internalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="font-medium text-[var(--accent-primary)] hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">
            Credible External References
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {article.externalReferences.map((ref) => (
              <li key={ref.url}>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] hover:underline"
                >
                  {ref.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </article>
  );
}
