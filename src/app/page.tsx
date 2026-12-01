import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Gauge,
  Github,
  Layers,
  Linkedin,
  Megaphone,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { skillCategories } from "@/data/skills";
import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { aeoQuestions } from "@/data/aeo";
import { buildPageMetadata } from "@/lib/seo";
import { WaterfallEntry, StagedReveal } from "@/components/MotionEffects";
import { Hero3DComposition } from "@/components/Hero3DComposition";
import { SeoProcessTimeline } from "@/components/SeoProcessTimeline";
import { AeoFaqSection } from "@/components/AeoFaqSection";

export const metadata = buildPageMetadata({
  title: "Technical SEO Specialist India | DevOps-Backed SEO & AEO",
  description:
    "Emerging Technical SEO, On-Page SEO & Google Ads Specialist in India with a DevOps background. Fast, crawlable websites built for search and AI visibility.",
  path: "/",
});

const serviceIcons: Record<string, typeof Search> = {
  "technical-seo": Wrench,
  "on-page-seo": Search,
  "seo-website-development": Code2,
  "off-page-seo": Compass,
  "google-ads": Megaphone,
};

export default function HomePage() {
  const featuredProjects = projectsData.slice(0, 2);

  return (
    <>
      {/* Hero Section: Two-Column Graphite & Burnt Orange + 3D Glassmorphic Visual */}
      <section className="bg-hero-ambient relative overflow-hidden border-b border-[var(--border-subtle)] py-14 sm:py-20 lg:py-24">
        {/* Subtle Background Technical Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.045] dark:opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--ink-muted) 1px, transparent 1px), linear-gradient(to bottom, var(--ink-muted) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <WaterfallEntry className="min-w-0 lg:col-span-6">
            <div
              data-waterfall-item
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-primary)]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
              <span>{siteConfig.hero.eyebrowLabel}</span>
            </div>

            <h1
              data-waterfall-item
              className="mt-5 font-display text-4xl font-bold leading-[1.08] text-[var(--ink-primary)] sm:text-5xl lg:text-6xl"
            >
              {siteConfig.hero.primaryHeadline}{" "}
              <span className="text-burnt-gradient block sm:inline">
                {siteConfig.hero.highlightedHeadline}
              </span>
            </h1>

            <p data-waterfall-item className="mt-4 font-display text-base font-medium text-[var(--ink-primary)] sm:text-lg">
              {siteConfig.name} — {siteConfig.differentiator}
            </p>

            <p
              data-waterfall-item
              className="prose-measure mt-3 text-base leading-relaxed text-[var(--ink-secondary)]"
            >
              {siteConfig.hero.description}
            </p>

            <p
              data-waterfall-item
              className="mt-4 font-mono text-xs text-[var(--ink-muted)]"
            >
              {siteConfig.hero.skillsSummary}
            </p>

            <div data-waterfall-item className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href={siteConfig.hero.primaryCta.href}
                className="btn-primary-glow inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
              >
                {siteConfig.hero.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={siteConfig.hero.secondaryCta.href}
                className="rounded-xl border border-[var(--border-subtle)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                {siteConfig.hero.secondaryCta.label}
              </Link>
            </div>

            <div
              data-waterfall-item
              className="mt-7 flex flex-wrap items-center gap-5 border-t border-[var(--divider-subtle)] pt-5 text-xs text-[var(--ink-secondary)]"
            >
              <a
                href={siteConfig.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--accent-primary)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={siteConfig.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--accent-primary)]"
              >
                <Github className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                GitHub
              </a>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-signal)]" aria-hidden="true" />
                India Market • English SEO &amp; AEO
              </span>
            </div>
          </WaterfallEntry>

          <div className="min-w-0 lg:col-span-6">
            <Hero3DComposition />
          </div>
        </div>
      </section>

      {/* About Me Preview (Editorial + Profile Frame) */}
      <section aria-labelledby="about-preview-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <StagedReveal className="grid gap-10 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                DevOps to Digital Marketing
              </p>
              <h2
                id="about-preview-heading"
                className="mt-2 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
              >
                From Infrastructure Reliability to Organic Search Growth
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                My transition from DevOps and technical operations into Digital Marketing and SEO is
                intentional. Working around Linux environments, deployments, and web architecture
                revealed a recurring gap: technically clean websites often remain invisible without
                search strategy, while marketing campaigns struggle when underlying websites are
                slow or poorly structured.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    icon: Layers,
                    title: "Website Architecture",
                    text: "Logical URL structures, shallow click depth, and semantic HTML.",
                  },
                  {
                    icon: Gauge,
                    title: "Core Web Vitals",
                    text: "LCP, INP, and CLS awareness backed by asset and font optimization.",
                  },
                  {
                    icon: Search,
                    title: "Crawling & Indexing",
                    text: "XML sitemaps, robots.txt accuracy, canonicals, and clean status codes.",
                  },
                  {
                    icon: Code2,
                    title: "Deployment Discipline",
                    text: "Git workflows and release checks that prevent SEO regressions.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                  >
                    <item.icon className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    <h3 className="mt-2 font-display text-sm font-bold text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  Read My Career Transition Story
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 lg:col-span-5">
              <img
                src={siteConfig.profileImage}
                alt={siteConfig.profileImageAlt}
                width={480}
                height={520}
                className="h-auto w-full rounded-xl border border-[var(--border-subtle)] object-cover"
              />
              <div className="mt-4">
                <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
                  {siteConfig.name}
                </p>
                <p className="font-mono text-xs text-[var(--accent-primary)]">
                  {siteConfig.roleTitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {siteConfig.usp}
                </p>
              </div>
            </div>
          </StagedReveal>
        </div>
      </section>

      {/* Skills Dashboard Preview */}
      <section
        aria-labelledby="skills-preview-heading"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Capabilities Matrix
              </p>
              <h2
                id="skills-preview-heading"
                className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
              >
                Core SEO, Marketing &amp; Technical Capabilities
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
                Transparent experience labels across SEO, Google Ads, and DevOps foundations—zero
                invented proficiency percentages.
              </p>
            </div>
            <Link
              href="/skills"
              className="text-sm font-semibold text-[var(--accent-primary)] hover:underline"
            >
              Inspect Full Skills &amp; Tools Dashboard
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat) => (
              <div
                key={cat.id}
                className="card-3d-surface rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                  {cat.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                  {cat.subtitle}
                </p>
                <p className="mt-3 text-sm text-[var(--ink-secondary)]">{cat.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-[var(--divider-subtle)] pt-3 text-xs text-[var(--ink-primary)]">
                  {cat.skills.slice(0, 4).map((s) => (
                    <li key={s.name} className="flex items-center justify-between gap-2">
                      <span className="truncate">{s.name}</span>
                      <span className="shrink-0 rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent-primary)]">
                        {s.level === "Practical Experience" ? "Practical" : s.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section aria-labelledby="projects-preview-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Selected Builds
              </p>
              <h2
                id="projects-preview-heading"
                className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
              >
                Featured SEO Portfolio Projects
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
                SEO-optimized portfolio website builds showcasing clean architecture, metadata
                improvements, and technical foundations. Editable placeholders are clearly labeled.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-sm font-semibold text-[var(--accent-primary)] hover:underline"
            >
              View All Projects &amp; Case Studies
            </Link>
          </div>

          <div className="mt-8 grid gap-7 lg:grid-cols-2">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                className="card-3d-surface group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              >
                <div className="overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                  <img
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    width={960}
                    height={560}
                    loading="lazy"
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                      {project.category}
                    </span>
                    {project.isPlaceholder && (
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                        Editable Template
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                    {project.shortDescription}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={`/case-studies/${project.slug}`}
                      className="btn-primary-glow rounded-xl px-4 py-2 text-xs font-semibold text-white"
                    >
                      Inspect Case Study
                    </Link>
                    <Link
                      href="/projects"
                      className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      Compare All Builds
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview (6 Cards: 5 Core Services + AEO Highlight) */}
      <section
        aria-labelledby="services-preview-heading"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Focused Offerings
              </p>
              <h2
                id="services-preview-heading"
                className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
              >
                SEO, AEO &amp; Digital Marketing Services
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
                Built for Indian businesses, startups, and hiring teams—grounded in transparent
                deliverables and realistic scope boundaries.
              </p>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-[var(--accent-primary)] hover:underline"
            >
              View Detailed Service Scopes
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, idx) => {
              const Icon = serviceIcons[service.slug] ?? Search;
              const isFeaturedGlass = idx === 0;
              return (
                <div
                  key={service.slug}
                  className={`card-3d-surface group flex flex-col justify-between rounded-2xl p-6 ${
                    isFeaturedGlass
                      ? "glass-panel"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                        {service.experienceTier === "Practical Delivery Experience"
                          ? "Practical Delivery"
                          : "Foundational"}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[var(--ink-primary)]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--ink-secondary)]">{service.tagline}</p>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    Learn More
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}

            {/* 6th Card: Dedicated Answer Engine Optimization (AEO) */}
            <div className="card-3d-surface group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-105">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                    AI Search Readiness
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[var(--ink-primary)]">
                  Answer Engine Optimization (AEO)
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                  Direct-answer formatting, consistent entity markup, and clean Schema.org JSON-LD
                  for Google AI Overviews and answer engines.
                </p>
              </div>
              <Link
                href="/blog/what-is-answer-engine-optimization"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
              >
                Learn More
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Connected SEO Process Timeline */}
      <section aria-labelledby="home-process-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Structured Workflow
              </p>
              <h2
                id="home-process-heading"
                className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
              >
                Repeatable SEO Execution Process
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
                From discovery and crawl analysis to on-page execution, technical fixes, and
                continuous Search Console monitoring.
              </p>
            </div>
            <Link
              href="/services#process-heading"
              className="text-sm font-semibold text-[var(--accent-primary)] hover:underline"
            >
              See Full 10-Step Workflow
            </Link>
          </div>

          <div className="mt-8">
            <SeoProcessTimeline compact />
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section
        aria-labelledby="why-work-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Working Principles
            </p>
            <h2
              id="why-work-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              Why Work With Me
            </h2>
            <p className="mt-2 text-base text-[var(--ink-secondary)]">
              Technical operations rigor combined with honest communication and structured SEO
              implementation.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.whyWorkWithMe.map((item) => (
              <div
                key={item.title}
                className="card-3d-surface rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <ShieldCheck className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AEO Question & Answer Section */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <AeoFaqSection items={aeoQuestions.slice(0, 6)} />
      </div>

      {/* Closing CTA Section with Burnt-Orange Ambient Glow */}
      <section aria-labelledby="final-cta-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="bg-closing-ambient relative overflow-hidden rounded-3xl border border-[#383D42] px-6 py-12 text-center text-[#F5F5F5] sm:px-12 sm:py-16">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F2A36B]">
              Ready to Collaborate
            </p>
            <h2 id="final-cta-heading" className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Let&apos;s Build Something That{" "}
              <span className="text-burnt-gradient">Gets Found.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#B8B8B8] sm:text-base">
              Looking for a Technical SEO audit, an SEO-friendly portfolio website, or an emerging
              SEO specialist for your Indian startup or digital marketing team? Let&apos;s talk
              through your site structure and search goals.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Link
                href="/contact"
                className="btn-primary-glow rounded-xl px-6 py-3 text-sm font-semibold text-white"
              >
                Discuss Your Project
              </Link>
              <Link
                href="/services"
                className="rounded-xl border border-[#383D42] px-6 py-3 text-sm font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF7733] hover:text-[#F2A36B]"
              >
                Review Service Scopes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
