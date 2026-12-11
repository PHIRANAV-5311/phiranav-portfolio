import Link from "next/link";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";
import { withBasePath } from "@/lib/seo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="font-display text-lg font-bold text-[var(--ink-primary)]">
              {siteConfig.brandWordmark}
            </Link>
            <p className="mt-2 max-w-md text-sm text-[var(--ink-secondary)]">
              {siteConfig.usp}
            </p>
            <p className="mt-3 text-xs font-medium text-[var(--ink-secondary)]">
              Target Market: {siteConfig.location.country} • Language: Professional English
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
              Navigation
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
              SEO Services
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--ink-secondary)] sm:flex-row sm:items-center">
          <p>
            {siteConfig.name} — {siteConfig.roleTitle}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="hover:text-[var(--accent-primary)]"
            >
              {siteConfig.contact.email}
            </a>
            <a href={withBasePath("/sitemap.xml")} className="hover:text-[var(--accent-primary)]">
              XML Sitemap
            </a>
            <a href={withBasePath("/robots.txt")} className="hover:text-[var(--accent-primary)]">
              Robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
