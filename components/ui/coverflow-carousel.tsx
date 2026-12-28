"use client";

import {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import type { GalleryItem, GalleryItemMeta } from "@/types/project";
import { CarouselCard } from "./coverflow-carousel/carousel-card";
import { CarouselControls } from "./coverflow-carousel/carousel-controls";
import {
  carouselReducer,
  wrapIndex,
} from "./coverflow-carousel/carousel-reducer";
import { useCarouselDrag } from "./coverflow-carousel/use-carousel-drag";

const EMPTY_SUBSCRIBE = () => () => {};
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

interface CoverflowCarouselProps {
  images: GalleryItem[];
  itemMeta?: GalleryItemMeta[];
  className?: string;
  autoScrollInterval?: number;
}

export function CoverflowCarousel({
  images,
  itemMeta,
  className,
  autoScrollInterval = 5000,
}: CoverflowCarouselProps) {
  const total = images.length;
  const [state, dispatch] = useReducer(carouselReducer, {
    active: 0,
    isPaused: false,
    isUserPaused: false,
    isDragging: false,
    dragOffset: 0,
    forcedTheme: null,
    interactionPause: false,
  });
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const mounted = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const { resolvedTheme } = useTheme();
  const haptic = useMobileHaptics();
  const containerRef = useRef<HTMLDivElement>(null);
  const interactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const lastStepAtRef = useRef(0);

  const [lastTheme, setLastTheme] = useState(resolvedTheme);
  if (resolvedTheme !== lastTheme) {
    setLastTheme(resolvedTheme);
    dispatch({ type: "SET_FORCED_THEME", payload: null });
  }

  const forcedTheme = state.forcedTheme;
  const currentTheme: "light" | "dark" = mounted
    ? (forcedTheme ?? (resolvedTheme === "dark" ? "dark" : "light"))
    : "light";
  const isDark = currentTheme === "dark";
  const hasThemePairs = images.some((img) => typeof img !== "string");

  const announceSlide = useCallback(
    (index: number) => {
      const normalized = wrapIndex(index, total);
      const label =
        itemMeta?.[normalized]?.title ?? `Screenshot ${normalized + 1}`;
      setLiveAnnouncement(`${label}, slide ${normalized + 1} of ${total}`);
    },
    [itemMeta, total],
  );

  const triggerInteractionPause = useCallback(() => {
    dispatch({ type: "SET_INTERACTION_PAUSE", payload: true });
    if (interactionTimeoutRef.current) {
      clearTimeout(interactionTimeoutRef.current);
    }
    interactionTimeoutRef.current = setTimeout(() => {
      dispatch({ type: "SET_INTERACTION_PAUSE", payload: false });
      interactionTimeoutRef.current = null;
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      dispatch({ type: "SET_PAUSED", payload: document.hidden });
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  const isAutoPlaying =
    total > 1 &&
    !reducedMotion &&
    !state.isUserPaused &&
    !state.isPaused &&
    !state.isDragging &&
    !state.interactionPause;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      if (performance.now() - lastStepAtRef.current < 1200) return;
      dispatch({ type: "NEXT_SLIDE", total });
    }, autoScrollInterval);
    return () => clearInterval(interval);
  }, [isAutoPlaying, total, autoScrollInterval]);

  const handleDragStart = useCallback(() => {
    dispatch({ type: "SET_DRAGGING", payload: true });
    triggerInteractionPause();
  }, [triggerInteractionPause]);

  const handleDragOffset = useCallback((offset: number) => {
    dispatch({ type: "SET_DRAG_OFFSET", payload: offset });
  }, []);

  const handleDragEnd = useCallback(
    (delta: number) => {
      dispatch({ type: "SNAP_SLIDE", delta, total });
      if (delta !== 0) {
        lastStepAtRef.current = performance.now();
        haptic.trigger("selection");
        announceSlide(state.active + delta);
      }
    },
    [total, haptic, announceSlide, state.active],
  );

  const handleHoverChange = useCallback((hovered: boolean) => {
    dispatch({ type: "SET_PAUSED", payload: hovered });
  }, []);

  const { shouldSuppressClick } = useCarouselDrag({
    containerRef,
    total,
    onDragStart: handleDragStart,
    onDragOffset: handleDragOffset,
    onDragEnd: handleDragEnd,
    onHoverChange: handleHoverChange,
  });

  const handleSelect = useCallback(
    (index: number) => {
      const normalized = wrapIndex(index, total);
      lastStepAtRef.current = performance.now();
      if (normalized !== state.active) {
        haptic.trigger("selection");
        announceSlide(normalized);
      }
      triggerInteractionPause();
      dispatch({ type: "SET_ACTIVE", payload: normalized, total });
    },
    [total, state.active, haptic, announceSlide, triggerInteractionPause],
  );

  const handleStep = useCallback(
    (direction: 1 | -1) => {
      if (total <= 1) return;
      lastStepAtRef.current = performance.now();
      haptic.trigger("selection");
      triggerInteractionPause();
      announceSlide(state.active + direction);
      dispatch({
        type: direction === 1 ? "NEXT_SLIDE" : "PREV_SLIDE",
        total,
      });
    },
    [total, state.active, haptic, triggerInteractionPause, announceSlide],
  );

  const handleCardClick = useCallback(
    (index: number) => {
      if (shouldSuppressClick() || index === state.active) return;
      handleSelect(index);
    },
    [shouldSuppressClick, state.active, handleSelect],
  );

  const handleTogglePlay = useCallback(() => {
    haptic.trigger("light");
    dispatch({ type: "TOGGLE_USER_PAUSED" });
  }, [haptic]);

  const handleToggleTheme = useCallback(() => {
    haptic.trigger("light");
    dispatch({
      type: "SET_FORCED_THEME",
      payload: currentTheme === "light" ? "dark" : "light",
    });
  }, [haptic, currentTheme]);

  const keyCallbacksRef = useRef({
    handleStep,
    handleSelect,
    handleTogglePlay,
    total,
    reducedMotion,
  });

  useEffect(() => {
    keyCallbacksRef.current = {
      handleStep,
      handleSelect,
      handleTogglePlay,
      total,
      reducedMotion,
    };
  }, [handleStep, handleSelect, handleTogglePlay, total, reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("[role='dialog']") ||
        target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      const cb = keyCallbacksRef.current;
      const isFocusedInside = !!target && container.contains(target);

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        cb.handleStep(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        cb.handleStep(1);
      } else if (isFocusedInside && e.key === "Home") {
        e.preventDefault();
        cb.handleSelect(0);
      } else if (isFocusedInside && e.key === "End") {
        e.preventDefault();
        cb.handleSelect(cb.total - 1);
      } else if (
        e.key === " " &&
        target === container &&
        !cb.reducedMotion &&
        cb.total > 1
      ) {
        e.preventDefault();
        cb.handleTogglePlay();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (total === 0) return null;

  const effectiveActive = state.active + state.dragOffset;
  const normalizedActive = wrapIndex(state.active, total);
  const activeTitle = itemMeta?.[normalizedActive]?.title;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="App screenshots"
      onFocus={() => dispatch({ type: "SET_PAUSED", payload: true })}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          dispatch({ type: "SET_PAUSED", payload: false });
        }
      }}
      className={cn(
        "relative mx-auto flex w-full max-w-6xl flex-col justify-center gap-3 py-4 touch-pan-y xl:h-full xl:gap-4 xl:py-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        state.isDragging ? "cursor-grabbing" : total > 1 ? "cursor-grab" : "",
        className,
      )}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* 3D Phone Stage */}
      <div className="relative flex h-[560px] w-full items-center justify-center overflow-x-clip touch-pan-y [perspective:900px] [transform-style:preserve-3d] sm:h-[630px] md:h-[685px] xl:h-[min(74dvh,740px)]">
        {images.map((item, i) => {
          const itemKey = typeof item === "string" ? item : item.light;
          const meta = itemMeta?.[i];
          return (
            <CarouselCard
              key={itemKey}
              item={item}
              forcedTheme={forcedTheme}
              alt={meta?.alt}
              label={meta?.title}
              index={i}
              active={effectiveActive}
              total={total}
              onClick={handleCardClick}
              isDragging={state.isDragging}
              reducedMotion={reducedMotion}
            />
          );
        })}
      </div>

      {/* Unified Bottom Control Dock */}
      <CarouselControls
        images={images}
        activeIndex={normalizedActive}
        activeTitle={activeTitle}
        hasThemePairs={hasThemePairs}
        forcedTheme={forcedTheme}
        isDark={isDark}
        isAutoPlaying={!state.isUserPaused && !reducedMotion}
        reducedMotion={reducedMotion}
        onPrev={() => handleStep(-1)}
        onNext={() => handleStep(1)}
        onSelect={handleSelect}
        onTogglePlay={handleTogglePlay}
        onToggleTheme={handleToggleTheme}
      />
    </div>
  );
}
