import { seoWorkProcess } from "@/data/services";

export function SeoProcessTimeline({ compact = false }: { compact?: boolean }) {
  const steps = compact ? seoWorkProcess.slice(0, 8) : seoWorkProcess;

  return (
    <div className="relative">
      {/* Connected Burnt Orange Vertical Line on Mobile, Grid Connector on Desktop */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-4 top-6 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)]/60 to-transparent md:hidden"
      />

      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((item) => (
          <li
            key={item.step}
            className="card-3d-surface relative ml-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 md:ml-0"
          >
            {/* Mobile Timeline Node */}
            <span
              aria-hidden="true"
              className="absolute -left-8 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent-primary)] bg-[var(--bg-canvas)] font-mono text-xs font-bold text-[var(--accent-primary)] md:hidden"
            >
              {String(item.step).padStart(2, "0")}
            </span>

            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent-primary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                STEP {String(item.step).padStart(2, "0")}
              </span>
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                {item.phase}
              </span>
            </div>

            <h3 className="mt-3 font-display text-base font-bold text-[var(--ink-primary)]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {item.summary}
            </p>
            <p className="mt-3 border-t border-[var(--divider-subtle)] pt-2.5 font-mono text-[11px] text-[var(--accent-signal)]">
              Output: {item.output}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
