"use client";

import { AnimatePresence, m } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Moon,
  Pause,
  Play,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types/project";

interface CarouselControlsProps {
  images: GalleryItem[];
  activeIndex: number;
  activeTitle?: string;
  hasThemePairs: boolean;
  forcedTheme: "light" | "dark" | null;
  isDark: boolean;
  isAutoPlaying: boolean;
  reducedMotion: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
  onTogglePlay: () => void;
  onToggleTheme: () => void;
}

export function CarouselControls({
  images,
  activeIndex,
  activeTitle,
  hasThemePairs,
  forcedTheme,
  isDark,
  isAutoPlaying,
  reducedMotion,
  onPrev,
  onNext,
  onSelect,
  onTogglePlay,
  onToggleTheme,
}: CarouselControlsProps) {
  const total = images.length;
  const showPlaybackControls = total > 1 && !reducedMotion;

  return (
    <div
      data-carousel-control=""
      className="relative z-30 flex flex-col items-center gap-2.5 px-4"
    >
      {/* Active caption & tabular counter */}
      <div className="flex min-h-6 max-w-md items-center justify-center gap-2 text-center">
        <div className="min-w-0 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <m.p
              key={`${activeIndex}-${activeTitle ?? ""}`}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="truncate text-sm font-medium text-foreground"
            >
              {activeTitle ?? `Screenshot ${activeIndex + 1}`}
            </m.p>
          </AnimatePresence>
        </div>
        <span aria-hidden="true" className="text-xs text-muted-foreground">
          ·
        </span>
        <span className="shrink-0 text-xs font-medium tabular-nums text-muted-foreground">
          {activeIndex + 1} / {total}
        </span>
      </div>

      {/* Primary navigation row (centered & symmetric) */}
      {total > 1 && (
        <div className="flex items-center justify-center gap-2.5 sm:gap-2">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous screenshot"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-background/75 text-foreground shadow-sm backdrop-blur-md transition-[background-color,transform] duration-200 hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-9 sm:w-9"
          >
            <ChevronLeft className="h-5 w-5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>

          <div
            className="flex items-center rounded-full border border-border/50 bg-background/60 px-2 py-0.5 backdrop-blur-md sm:px-1.5"
            role="tablist"
            aria-label="Choose screenshot"
          >
            {images.map((item, idx) => {
              const dotKey = typeof item === "string" ? item : item.light;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`dot-${dotKey}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={`Go to screenshot ${idx + 1}`}
                  onClick={() => onSelect(idx)}
                  className="group flex h-10 items-center justify-center px-1.5 focus-visible:outline-none sm:h-7 sm:px-1"
                >
                  <span
                    className={cn(
                      "block h-2 rounded-full transition-[width,background-color] duration-300 group-focus-visible:ring-2 group-focus-visible:ring-primary group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background sm:h-1.5",
                      isActive
                        ? "w-7 bg-foreground sm:w-6"
                        : "w-2 bg-foreground/25 group-hover:bg-foreground/50 sm:w-1.5",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next screenshot"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-background/75 text-foreground shadow-sm backdrop-blur-md transition-[background-color,transform] duration-200 hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-9 sm:w-9"
          >
            <ChevronRight
              className="h-5 w-5 sm:h-4 sm:w-4"
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {/* Secondary utility row (playback & app theme) */}
      {(showPlaybackControls || hasThemePairs) && (
        <div className="flex items-center justify-center gap-2.5 sm:gap-2">
          {showPlaybackControls && (
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={
                isAutoPlaying ? "Pause auto-advance" : "Resume auto-advance"
              }
              aria-pressed={!isAutoPlaying}
              className="flex h-10 items-center gap-2 rounded-full border border-border/50 bg-background/60 px-4 text-sm font-medium text-muted-foreground shadow-xs backdrop-blur-md transition-[background-color,color,transform] duration-200 hover:bg-muted hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-8 sm:gap-1.5 sm:px-3 sm:text-xs"
            >
              {isAutoPlaying ? (
                <>
                  <Pause
                    className="h-3.5 w-3.5 sm:h-3 sm:w-3"
                    aria-hidden="true"
                  />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play
                    className="h-3.5 w-3.5 translate-x-[0.5px] sm:h-3 sm:w-3"
                    aria-hidden="true"
                  />
                  <span>Play</span>
                </>
              )}
            </button>
          )}

          {hasThemePairs && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                forcedTheme === null
                  ? "Toggle screenshot theme"
                  : `Switch screenshot theme to ${isDark ? "light" : "dark"} mode`
              }
              className="flex h-10 items-center gap-1 rounded-full border border-border/50 bg-background/60 p-1 shadow-xs backdrop-blur-md transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-8 sm:gap-0.5 sm:p-0.5"
            >
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full transition-[background-color,color] duration-250 sm:h-6.5 sm:w-6.5",
                  forcedTheme === null
                    ? "bg-primary text-primary-foreground shadow-xs dark:bg-transparent dark:text-muted-foreground dark:shadow-none"
                    : forcedTheme === "light"
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground",
                )}
              >
                <Sun className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              </span>
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full transition-[background-color,color] duration-250 sm:h-6.5 sm:w-6.5",
                  forcedTheme === null
                    ? "text-muted-foreground dark:bg-primary dark:text-primary-foreground dark:shadow-xs"
                    : forcedTheme === "dark"
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground",
                )}
              >
                <Moon
                  className="h-4 w-4 sm:h-3.5 sm:w-3.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
