"use client";

import { useHydrated } from "@/hooks/use-hydrated";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Star } from "lucide-react";
import type { Testimonial } from "@/types/testimonial";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";

const Beams = dynamic(
  () => import("@/components/ui/beams/beams").then((mod) => mod.Beams),
  { ssr: false },
);

function TestimonialBackground() {
  const { resolvedTheme } = useTheme();
  const isLight = useHydrated() && resolvedTheme === "light";
  return (
    <>
      <div className="absolute inset-0">
        <Beams
          color="#ffffff"
          backgroundColor={isLight ? "#fafafa" : "#0a0a0a"}
          lightMode={isLight}
          beamWidth={140}
          rotation={30}
          speed={1}
          glow={isLight ? 0.45 : 0.6}
          brightness={isLight ? 1.45 : 1.6}
          grain={isLight ? 0.08 : 0.35}
        />
      </div>
      {/* Adaptive scrim keeps typography high-contrast in both light and dark themes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#fafafa]/90 via-[#fafafa]/50 to-transparent dark:from-black/85 dark:via-black/45 dark:to-transparent"
      />
    </>
  );
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

const EASE = [0.22, 1, 0.36, 1] as const;
const SWIPE_THRESHOLD = 48;

export function TestimonialCarousel({
  testimonials,
}: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const reduce = Boolean(useReducedMotion());
  const haptic = useMobileHaptics();

  const isPaused = isManuallyPaused || isTouching;

  const total = testimonials.length;
  const active = total > 0 ? testimonials[index % total] : null;
  const stars = active?.stars ?? 5;

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    haptic.trigger("selection");
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total, haptic]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    haptic.trigger("selection");
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  }, [total, haptic]);

  const handleTogglePause = useCallback(() => {
    haptic.trigger("selection");
    setIsManuallyPaused((prev) => !prev);
  }, [haptic]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || total <= 1) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        touchStartRef.current = null;
        return;
      }
      const touch = e.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
      setIsTouching(true);
    };

    const onTouchEnd = (e: TouchEvent) => {
      setIsTouching(false);
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || e.changedTouches.length !== 1) return;
      const touch = e.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (
        Math.abs(dx) >= SWIPE_THRESHOLD &&
        Math.abs(dx) > Math.abs(dy) * 1.2
      ) {
        if (dx < 0) handleNext();
        else handlePrev();
      }
    };

    const onTouchCancel = () => {
      touchStartRef.current = null;
      setIsTouching(false);
    };

    panel.addEventListener("touchstart", onTouchStart, { passive: true });
    panel.addEventListener("touchend", onTouchEnd, { passive: true });
    panel.addEventListener("touchcancel", onTouchCancel, { passive: true });
    return () => {
      panel.removeEventListener("touchstart", onTouchStart);
      panel.removeEventListener("touchend", onTouchEnd);
      panel.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [total, handleNext, handlePrev]);

  return (
    <div
      ref={panelRef}
      className="relative flex min-h-[420px] w-full flex-col justify-end overflow-hidden rounded-xl border border-border/80 bg-[#fafafa] touch-pan-y select-none dark:border-transparent dark:bg-[#0a0a0a] lg:min-h-[600px]"
    >
      <TestimonialBackground />

      <div className="relative z-10 flex flex-col gap-5 p-6 sm:p-8 lg:p-10">
        <div
          aria-live="polite"
          className="flex min-h-[140px] flex-col justify-end"
        >
          <AnimatePresence mode="wait" initial={false}>
            {active ? (
              <m.figure
                key={active.name}
                initial={reduce ? false : { opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: direction * -24 }}
                transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
                className="space-y-4"
              >
                <div
                  className="flex items-center gap-1"
                  aria-label={`${stars} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      aria-hidden="true"
                      className={
                        starIndex < stars
                          ? "h-4 w-4 fill-foreground text-foreground dark:fill-white dark:text-white"
                          : "h-4 w-4 fill-transparent text-foreground/30 dark:text-white/40"
                      }
                    />
                  ))}
                </div>

                <blockquote className="max-w-xl text-base leading-relaxed font-medium text-foreground sm:text-lg lg:text-xl dark:text-white">
                  &ldquo;{active.content}&rdquo;
                </blockquote>

                <figcaption className="flex items-end justify-between gap-4 pt-1">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground dark:text-white">
                      — {active.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground dark:text-white/80">
                      {active.project}
                      {active.platform ? ` · ${active.platform}` : ""}
                    </p>
                  </div>
                </figcaption>
              </m.figure>
            ) : null}
          </AnimatePresence>
        </div>

        {total > 1 && (
          <div className="space-y-4">
            <div
              aria-hidden="true"
              className="relative h-[2px] w-full overflow-hidden rounded-full bg-foreground/15 dark:bg-white/15"
            >
              {!reduce && (
                <div
                  key={index}
                  onAnimationEnd={() => {
                    setDirection(1);
                    setIndex((prev) => (prev + 1) % total);
                  }}
                  style={{
                    animationPlayState: isPaused ? "paused" : "running",
                  }}
                  className="animate-review-progress absolute inset-0 bg-foreground dark:bg-white"
                />
              )}
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs tabular-nums text-muted-foreground dark:text-white/80">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2.5">
                {!reduce && (
                  <button
                    type="button"
                    onClick={handleTogglePause}
                    aria-label={
                      isManuallyPaused
                        ? "Resume testimonials"
                        : "Pause testimonials"
                    }
                    aria-pressed={isManuallyPaused}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 bg-white/75 text-foreground backdrop-blur-xs transition-[background-color,border-color,transform] duration-200 hover:border-foreground/50 hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafafa] dark:border-white/30 dark:bg-black/25 dark:text-white dark:hover:border-white/70 dark:hover:bg-white/15 dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#0a0a0a] cursor-pointer"
                  >
                    {isManuallyPaused ? (
                      <Play className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 bg-white/75 text-foreground backdrop-blur-xs transition-[background-color,border-color,transform] duration-200 hover:border-foreground/50 hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafafa] dark:border-white/30 dark:bg-black/25 dark:text-white dark:hover:border-white/70 dark:hover:bg-white/15 dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#0a0a0a] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 bg-white/75 text-foreground backdrop-blur-xs transition-[background-color,border-color,transform] duration-200 hover:border-foreground/50 hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafafa] dark:border-white/30 dark:bg-black/25 dark:text-white dark:hover:border-white/70 dark:hover:bg-white/15 dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#0a0a0a] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
