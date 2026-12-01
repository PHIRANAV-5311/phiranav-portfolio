"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { AeoQuestion } from "@/data/aeo";

export function AeoFaqSection({
  items,
  title = "Clear Answers About Technical SEO & AEO",
  subtitle = "Direct, factual explanations structured for visitors, hiring managers, and AI-powered search systems.",
}: {
  items: AeoQuestion[];
  title?: string;
  subtitle?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section id="aeo-faq" aria-labelledby="aeo-faq-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 id="aeo-faq-heading" className="font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)]">{subtitle}</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors"
              >
                <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                  {item.question}
                </h3>
                {/* Direct answer always rendered in DOM for full crawlability and AEO retrieval */}
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.directAnswer}
                </p>

                <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    <span>{isOpen ? "Hide practical context" : "Read practical context"}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-2.5 space-y-2 text-sm text-[var(--ink-secondary)]">
                      <p>{item.practicalDetail}</p>
                      {item.relatedLink && (
                        <Link
                          href={item.relatedLink.href}
                          className="inline-block text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                        >
                          {item.relatedLink.label}
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
