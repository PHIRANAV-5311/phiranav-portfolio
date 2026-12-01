import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-sm font-medium text-[var(--accent-primary)]">HTTP 404</p>
      <h1 className="mt-3 font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-base text-[var(--ink-secondary)]">
        The URL you requested does not exist or has moved. Use the links below to inspect core SEO
        services, portfolio builds, or insights.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="btn-primary-glow rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Home
        </Link>
        <Link
          href="/services"
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
        >
          Explore Services
        </Link>
        <Link
          href="/contact"
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
        >
          Contact
        </Link>
      </div>
    </section>
  );
}
