import Link from "next/link";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { SkillsExplorer } from "@/components/SkillsExplorer";

export const metadata = buildPageMetadata({
  title: "SEO, AEO & Digital Marketing Skills | Tools & Capabilities",
  description:
    "Explore On-Page SEO, Technical SEO, Off-Page SEO, AEO & GEO, Google Ads basics, and SEO tools—with honest experience labels and editable tool cards.",
  path: "/skills",
});

export default function SkillsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Skills & Expertise", path: "/skills" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
          Skills, SEO Capabilities &amp; Technical Tooling
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
          Every capability below is categorized honestly by experience level—distinguishing{" "}
          <strong>Practical Experience</strong> from <strong>Familiar</strong> and{" "}
          <strong>Currently Learning</strong> areas rather than inventing arbitrary percentage
          bars.
        </p>
      </div>

      <div className="mt-10">
        <SkillsExplorer />
      </div>

      <div className="mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Want to see these skills applied to real builds?
          </h2>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Review portfolio website implementations, metadata structures, and technical case
            studies.
          </p>
        </div>
        <Link
          href="/projects"
          className="btn-primary-glow mt-4 inline-block shrink-0 rounded-xl px-5 py-2.5 text-sm font-semibold text-white sm:mt-0"
        >
          Explore Projects
        </Link>
      </div>
    </div>
  );
}
