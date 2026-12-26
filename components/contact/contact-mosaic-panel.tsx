"use client";

import { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import type { Testimonial } from "@/types/testimonial";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";

const Beams = dynamic(
  () => import("@/components/ui/beams/beams").then((mod) => mod.Beams),
  { ssr: false },
);

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

interface ContactMosaicPanelProps {
  testimonials: Testimonial[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactMosaicPanel({ testimonials }: ContactMosaicPanelProps) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const reduce = Boolean(useReducedMotion());
  const haptic = useMobileHaptics();

  const isLight = mounted && resolvedTheme === "light";
  const total = testimonials.length;
  const active = total > 0 ? testimonials[index % total] : null;
  const stars = active?.stars ?? 5;

  const handlePrev = () => {
    if (total <= 1) return;
    haptic.trigger("selection");
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    haptic.trigger("selection");
    setIndex((prev) => (prev + 1) % total);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      className="relative flex min-h-[420px] w-full flex-col justify-end overflow-hidden rounded-xl border border-border/60 bg-[#f4f4f5] dark:border-transparent dark:bg-[#0a0a0a] lg:min-h-[600px]"
    >
      <div className="absolute inset-0">
        <Beams
          color="#ffffff"
          backgroundColor={isLight ? "#f4f4f5" : "#0a0a0a"}
          lightMode={isLight}
          beamWidth={140}
          rotation={30}
          speed={1}
          glow={0.6}
          brightness={1.6}
          grain={isLight ? 0.25 : 0.35}
        />
      </div>

      {/* Adaptive scrim keeps typography high-contrast in both light and dark themes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#f4f4f5]/85 via-[#f4f4f5]/45 to-transparent dark:from-black/85 dark:via-black/45 dark:to-transparent"
      />

      <div className="relative z-10 flex flex-col gap-5 p-6 sm:p-8 lg:p-10">
        <div
          aria-live="polite"
          className="flex min-h-[140px] flex-col justify-end"
        >
          <AnimatePresence mode="wait" initial={false}>
            {active ? (
              <m.figure
                key={active.name}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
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
                  onAnimationEnd={() => setIndex((prev) => (prev + 1) % total)}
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
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 bg-white/70 text-foreground backdrop-blur-xs transition-[background-color,border-color,transform] duration-200 hover:border-foreground/50 hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f4f5] dark:border-white/30 dark:bg-black/25 dark:text-white dark:hover:border-white/70 dark:hover:bg-white/15 dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#0a0a0a] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 bg-white/70 text-foreground backdrop-blur-xs transition-[background-color,border-color,transform] duration-200 hover:border-foreground/50 hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f4f5] dark:border-white/30 dark:bg-black/25 dark:text-white dark:hover:border-white/70 dark:hover:bg-white/15 dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#0a0a0a] cursor-pointer"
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
