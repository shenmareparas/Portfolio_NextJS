"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/data/config";
import "./footer.css";

const WORDMARK_STYLE = {
  fontSize: "clamp(1.95rem, 10.4vw, 9.75rem)",
} as const;

export function FooterWordmark() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!canHover || reducedMotion) return undefined;

    let rafId: number | null = null;
    let nextX = 0;
    let nextY = 0;

    const applyPosition = () => {
      rafId = null;
      el.style.setProperty("--fx", `${nextX}px`);
      el.style.setProperty("--fy", `${nextY}px`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      nextX = event.clientX - rect.left;
      nextY = event.clientY - rect.top;
      el.dataset.active = "true";
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyPosition);
      }
    };

    const handlePointerLeave = () => {
      el.dataset.active = "false";
    };

    el.addEventListener("pointermove", handlePointerMove, { passive: true });
    el.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      data-active="false"
      aria-hidden="true"
      className="footer-wordmark-wrap relative w-full overflow-hidden pt-10 pb-2 sm:pt-12 sm:pb-4 select-none"
    >
      <p
        style={WORDMARK_STYLE}
        className="w-full whitespace-nowrap text-center font-bold uppercase leading-[0.86] tracking-[-0.055em] bg-linear-to-b from-foreground/15 via-foreground/8 to-transparent bg-clip-text text-transparent"
      >
        {siteConfig.footer.wordmark}
      </p>
      <p
        style={WORDMARK_STYLE}
        className="footer-wordmark-spotlight pointer-events-none absolute inset-x-0 top-10 sm:top-12 w-full whitespace-nowrap text-center font-bold uppercase leading-[0.86] tracking-[-0.055em] bg-linear-to-b from-foreground/55 via-foreground/30 to-transparent bg-clip-text text-transparent"
      >
        {siteConfig.footer.wordmark}
      </p>
    </div>
  );
}
