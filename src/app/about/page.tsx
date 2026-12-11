import Link from "next/link";
import { siteConfig } from "@/data/site";
import { careerTimeline } from "@/data/timeline";
import { buildBreadcrumbSchema, buildPageMetadata, buildProfilePageSchema, withBasePath } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildPageMetadata({
  title: "About Me | Computer Science Graduate in SEO & Digital Marketing",
  description:
    "Discover how a B.Sc. Computer Science background strengthens website architecture, Core Web Vitals, crawlability, and ethical SEO & AEO execution in India.",
  path: "/about",
  type: "profile",
});

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={[buildProfilePageSchema(), buildBreadcrumbSchema(breadcrumbs)]} />
      <Breadcrumbs items={breadcrumbs} />

      {/* Direct AEO Answer & Story Header */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <h1 className="font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
            Computer Science Graduate Transitioning to SEO &amp; Digital Marketing
          </h1>
          <p className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-soft)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]">
            <strong>Career Objective:</strong> {siteConfig.careerObjective}
          </p>

          <div className="prose-measure mt-6 space-y-4 text-base leading-relaxed text-[var(--ink-secondary)]">
            <p>
              I hold a <strong>B.Sc. in Computer Science (2021–2024)</strong> from Alagappa
              University and come from Kavindapadi, Erode, Tamil Nadu. Between March 2025 and August
              2026, I dedicated time to SSC CGL competitive exam preparation—building strong
              quantitative aptitude, logical reasoning, and structured analytical habits before
              focusing full-time on Digital Marketing and Search Engine Optimization.
            </p>
            <p>
              My foundation in Computer Science, semantic HTML/CSS, and modern web builds gives me
              a practical edge in Technical SEO: understanding HTTP response codes, client-side
              vs. static rendering, Core Web Vitals, and clean HTML structure makes it
              straightforward to spot why websites lose crawl efficiency or fail speed checks.
            </p>
            <p>
              To turn foundational study into real output, I designed, developed, and deployed a
              responsive portfolio website on GitHub Pages in November 2026 for a Digital Marketer
              and SMM Specialist ({" "}
              <code className="font-mono text-xs">swathika1993.github.io/portfolio-S/</code>), and
              subsequently conducted live technical SEO, Local SEO, and E-E-A-T diagnostic audits
              including a full audit of a Coimbatore tiles showroom ({" "}
              <code className="font-mono text-xs">beautywares.in</code>).
            </p>
          </div>
        </div>

        <aside className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:col-span-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Profile Summary
          </p>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--ink-primary)]">
            {siteConfig.name}
          </h2>
          <p className="mt-1 text-xs font-medium text-[var(--accent-primary)]">{siteConfig.roleTitle}</p>
          <p className="mt-2 font-mono text-xs text-[var(--ink-muted)]">
            {siteConfig.location.city} • English SEO &amp; AEO
          </p>
          <p className="mt-4 border-t border-[var(--divider-subtle)] pt-4 text-sm text-[var(--ink-secondary)]">
            {siteConfig.contact.availabilityNote}
          </p>
          <ul className="mt-4 space-y-1.5 text-xs text-[var(--ink-secondary)]">
            <li>
              <strong className="text-[var(--ink-primary)]">Email:</strong>{" "}
              {siteConfig.contact.email}
            </li>
            <li>
              <strong className="text-[var(--ink-primary)]">Phone / WhatsApp:</strong>{" "}
              {siteConfig.contact.whatsappDisplay}
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link
              href="/projects"
              className="btn-primary-glow rounded-xl px-4 py-2 text-xs font-semibold text-white"
            >
              Explore Projects
            </Link>
            <a
              href={withBasePath(siteConfig.resumePath)}
              download
              className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              Download Resume
            </a>
          </div>
        </aside>
      </section>

      {/* Education & Career Development */}
      <section aria-labelledby="education-heading" className="mt-16">
        <h2
          id="education-heading"
          className="font-display text-2xl font-bold text-[var(--ink-primary)]"
        >
          Education &amp; Career Development
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {siteConfig.education.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <p className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                {edu.period}
              </p>
              <h3 className="mt-2 font-display text-base font-bold text-[var(--ink-primary)]">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">{edu.institution}</p>
            </div>
          ))}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <p className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
              {siteConfig.careerDevelopment.period}
            </p>
            <h3 className="mt-2 font-display text-base font-bold text-[var(--ink-primary)]">
              {siteConfig.careerDevelopment.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {siteConfig.careerDevelopment.description}
            </p>
          </div>
        </div>
      </section>

      {/* How Computer Science & Technical SEO Complement Each Other */}
      <section aria-labelledby="cs-seo-bridge" className="mt-16">
        <h2
          id="cs-seo-bridge"
          className="font-display text-2xl font-bold text-[var(--ink-primary)]"
        >
          How Computer Science Fundamentals Support Technical SEO
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
          Each foundational web engineering concept translates directly into cleaner search engine
          crawlability and stronger user experience.
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)]">
                <th className="px-5 py-3.5 font-display font-semibold text-[var(--ink-primary)]">
                  Web &amp; CS Fundamental
                </th>
                <th className="px-5 py-3.5 font-display font-semibold text-[var(--ink-primary)]">
                  Direct Impact on SEO &amp; AEO
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              <tr>
                <td className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                  Server &amp; HTTP Status Discipline
                </td>
                <td className="px-5 py-3.5 text-[var(--ink-secondary)]">
                  Clean 200 / 301 / 404 responses, HTTPS enforcement, and zero redirect chains.
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                  Performance, Caching &amp; Asset Pipelines
                </td>
                <td className="px-5 py-3.5 text-[var(--ink-secondary)]">
                  Faster Time to First Byte (TTFB), lower LCP, and stable CLS on Indian mobile networks.
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                  Clean Version Control &amp; Release Checks
                </td>
                <td className="px-5 py-3.5 text-[var(--ink-secondary)]">
                  Prevents accidental staging noindex leaks, broken robots.txt rules, or missing canonicals.
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                  Structured Code &amp; Static HTML Delivery
                </td>
                <td className="px-5 py-3.5 text-[var(--ink-secondary)]">
                  Ensures search crawlers and AI answer engines read full content immediately without JS delays.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Career Journey Timeline */}
      <section aria-labelledby="career-timeline-heading" className="mt-16">
        <h2
          id="career-timeline-heading"
          className="font-display text-2xl font-bold text-[var(--ink-primary)]"
        >
          Career Journey &amp; Transition Timeline
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
          A step-by-step progression from Computer Science foundations to hands-on Technical SEO,
          portfolio builds, live website audits, and AEO.
        </p>

        <ol className="mt-8 space-y-5">
          {careerTimeline.map((stage) => (
            <li
              key={stage.step}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] font-mono text-xs font-bold text-[var(--accent-primary)]">
                    0{stage.step}
                  </span>
                  <span className="text-xs font-semibold text-[var(--accent-signal)]">
                    {stage.phaseLabel}
                  </span>
                </div>
                <span className="font-mono text-xs text-[var(--ink-secondary)]">
                  {stage.editablePeriod}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-[var(--ink-primary)]">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">{stage.summary}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[var(--ink-secondary)]">
                {stage.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
