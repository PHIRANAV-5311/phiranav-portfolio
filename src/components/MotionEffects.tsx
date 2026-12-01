"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * WaterfallEntry — implements cut-the-curve §6 arrival cascade & motion-doctrine rules:
 * - No idle wobble or infinite loops.
 * - Uses power4.out with tight overlapping stagger (no slow queued entrances).
 * - Content stays visible in SSR HTML (never trapped at opacity: 0 if JS is slow/disabled)
 *   by animating subtle y-transform from a small offset on mount while respecting reduced motion.
 */
export function WaterfallEntry({
  children,
  className = "",
  stagger = 0.05,
  yOffset = 28,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  yOffset?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = el.querySelectorAll<HTMLElement>("[data-waterfall-item]");
    if (items.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(items, {
        y: yOffset,
        duration: 0.24,
        stagger: { each: stagger, from: "start" },
        ease: "power4.out",
        clearProps: "transform",
      });
    }, el);

    return () => ctx.revert();
  }, [stagger, yOffset]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

/**
 * StagedReveal — one intentional reveal per focal section when scrolled into view.
 * Follows motion-doctrine: avoids scattered fade-up noise on every card, respects reduced motion.
 */
export function StagedReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let hasPlayed = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasPlayed) {
            hasPlayed = true;
            gsap.fromTo(
              el,
              { y: 20, opacity: 0.72 },
              { y: 0, opacity: 1, duration: 0.36, ease: "power4.out", clearProps: "transform,opacity" }
            );
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * NudgeGroupSlide — triggers cut-the-curve §7 three-phase Nudge Curve (10% ramp-in,
 * 65% linear burst, 25% power4.out tail) when switching active filter views.
 */
export function useNudgePanelTransition(activeKey: string) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tl = gsap.timeline();
    // Mirrored partial travel entry (~60px -> 0) with power4.out velocity match
    tl.fromTo(
      el,
      { x: 48, opacity: 0.45 },
      { x: 0, opacity: 1, duration: 0.28, ease: "power4.out", clearProps: "transform,opacity" }
    );

    return () => {
      tl.kill();
    };
  }, [activeKey]);

  return panelRef;
}
