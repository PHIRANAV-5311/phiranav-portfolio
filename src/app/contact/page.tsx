import { Download, Github, Linkedin, Mail, MapPin, MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbSchema, buildPageMetadata, withBasePath } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildPageMetadata({
  title: "Contact | Hire a Technical SEO Specialist in India",
  description:
    "Let's improve your website's search visibility. Reach out for Technical SEO audits, On-Page optimization, SEO-friendly web builds, or SEO roles in India.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full opacity-45 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--orange-glow) 0%, transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
        <Breadcrumbs items={breadcrumbs} />

        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Start a Conversation
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
            Let&apos;s Build Something That{" "}
            <span className="text-burnt-gradient">Gets Found.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
            {siteConfig.contact.availabilityNote}
          </p>
        </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Direct Contact &amp; Profiles
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Reach out directly for freelance SEO projects, website builds, or SEO roles in India.
            </p>

            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[var(--ink-secondary)]">
                    Email
                  </span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-medium text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[var(--ink-secondary)]">
                    LinkedIn
                  </span>
                  <a
                    href={siteConfig.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all font-medium text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                  >
                    {siteConfig.contact.linkedin}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Github className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[var(--ink-secondary)]">
                    GitHub
                  </span>
                  <a
                    href={siteConfig.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all font-medium text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                  >
                    {siteConfig.contact.github}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-signal)]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[var(--ink-secondary)]">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                  >
                    {siteConfig.contact.whatsappDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[var(--ink-secondary)]">
                    Location
                  </span>
                  <span className="font-medium text-[var(--ink-primary)]">
                    {siteConfig.location.locality}, {siteConfig.location.region}, {siteConfig.location.country}
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Resume / CV
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Download Phiranav S&apos;s updated resume PDF covering B.Sc. Computer Science, SEO &amp;
              AEO skills, and live website projects.
            </p>
            <a
              href={withBasePath(siteConfig.resumePath)}
              download
              className="btn-primary-glow mt-4 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume (PDF)
            </a>
          </div>
        </aside>
      </div>
      </div>
    </div>
  );
}
