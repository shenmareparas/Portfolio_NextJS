"use client";

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useReducer,
} from "react";
import ReactDOM from "react-dom";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { GalleryItem } from "@/types/project";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import {
  CarouselCard,
  NavigationButton,
  ThemeToggle,
} from "./coverflow-carousel/carousel-card";
import { carouselReducer } from "./coverflow-carousel/carousel-reducer";

interface CoverflowCarouselProps {
  images: GalleryItem[];
  className?: string;
  autoScrollInterval?: number;
}

export function CoverflowCarousel({
  images,
  className,
  autoScrollInterval = 3000,
}: CoverflowCarouselProps) {
  const [state, dispatch] = useReducer(carouselReducer, {
    active: 0,
    isPaused: false,
    dragOffset: 0,
    mounted: false,
    forcedTheme: null,
    interactionPause: false,
  });

  const { resolvedTheme } = useTheme();
  const haptic = useMobileHaptics();
  const interactionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const [lastTheme, setLastTheme] = useState(resolvedTheme);
  if (resolvedTheme !== lastTheme) {
    setLastTheme(resolvedTheme);
    dispatch({ type: "SET_FORCED_THEME", payload: null });
  }

  const currentTheme = state.forcedTheme || resolvedTheme || "light";
  const isDark = currentTheme === "dark";
  const themeToSet = currentTheme === "light" ? "dark" : "light";

  const getImageUrl = useCallback(
    (item: GalleryItem) => {
      if (typeof item === "string") return item;
      // Fallback to light if not mounted or theme not resolved yet
      if (!state.mounted || !resolvedTheme) return item.light;
      return isDark ? item.dark : item.light;
    },
    [state.mounted, resolvedTheme, isDark],
  );

  useEffect(() => {
    dispatch({ type: "SET_MOUNTED" });
  }, []);

  const triggerInteractionPause = useCallback(() => {
    dispatch({ type: "SET_INTERACTION_PAUSE", payload: true });
    if (interactionTimeoutRef.current)
      clearTimeout(interactionTimeoutRef.current);
    interactionTimeoutRef.current = setTimeout(() => {
      dispatch({ type: "SET_INTERACTION_PAUSE", payload: false });
    }, 3000);
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      dispatch({ type: "SET_PAUSED", payload: document.hidden });
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (state.isPaused || state.interactionPause) return;
    const interval = setInterval(() => {
      dispatch({ type: "NEXT_SLIDE", total: images.length });
    }, autoScrollInterval);
    return () => clearInterval(interval);
  }, [
    state.isPaused,
    state.interactionPause,
    images.length,
    autoScrollInterval,
  ]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        triggerInteractionPause();
        dispatch({ type: "PREV_SLIDE", total: images.length });
      } else if (e.key === "ArrowRight") {
        triggerInteractionPause();
        dispatch({ type: "NEXT_SLIDE", total: images.length });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length, triggerInteractionPause]);

  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);
  const minSwipeDistance = 50;

  const isDraggingRef = useRef(false);
  const mouseStart = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseEnter = () =>
      dispatch({ type: "SET_PAUSED", payload: true });
    const handleMouseLeave = () =>
      dispatch({ type: "SET_PAUSED", payload: false });

    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      mouseStart.current = e.clientX;
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      if (mouseStart.current === null) return;
      const distance = mouseStart.current - e.clientX;
      if (Math.abs(distance) > minSwipeDistance) {
        haptic.trigger("selection");
        triggerInteractionPause();
        if (distance > 0)
          dispatch({ type: "NEXT_SLIDE", total: images.length });
        else dispatch({ type: "PREV_SLIDE", total: images.length });
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchEnd.current = null;
      touchStart.current = e.targetTouches[0].clientX;
    };

    const handleTouchMove = (e: TouchEvent) => {
      touchEnd.current = e.targetTouches[0].clientX;
    };

    const handleTouchEnd = () => {
      if (touchStart.current === null || touchEnd.current === null) return;
      const distance = touchStart.current - touchEnd.current;
      if (Math.abs(distance) > minSwipeDistance) {
        haptic.trigger("selection");
        triggerInteractionPause();
        if (distance > 0)
          dispatch({ type: "NEXT_SLIDE", total: images.length });
        else dispatch({ type: "PREV_SLIDE", total: images.length });
      }
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);
    container.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    container.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    container.addEventListener("touchmove", handleTouchMove, { passive: true });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
      container.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [images.length, triggerInteractionPause, haptic]);

  const handleCardClick = useCallback(
    (index: number) => {
      if (index === state.active) return;
      haptic.trigger("selection");
      triggerInteractionPause();
      dispatch({ type: "SET_ACTIVE", payload: index });
    },
    [state.active, triggerInteractionPause, haptic],
  );

  const toggleTheme = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      haptic.trigger("light");
      const switchTheme = () => {
        ReactDOM.flushSync(() => {
          dispatch({
            type: "SET_FORCED_THEME",
            payload: themeToSet,
          });
        });
      };
      if (!document.startViewTransition) {
        switchTheme();
        return;
      }

      const transition = document.startViewTransition(switchTheme);

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)"],
          },
          {
            duration: 700,
            easing: "ease-in-out",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      });
    },
    [themeToSet, haptic, dispatch],
  );

  const effectiveActive = Math.round(state.active + state.dragOffset);
  const normalizedActive =
    ((effectiveActive % images.length) + images.length) % images.length;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label="App screenshots coverflow (Use Left/Right arrow keys to navigate)"
      className={cn(
        "relative w-full max-w-6xl mx-auto py-12 xl:flex xl:flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-3xl",
        className,
      )}
    >
      <div className="relative w-full h-[640px] sm:h-[700px] xl:h-auto xl:flex-1 xl:min-h-0 xl:pb-7 flex items-center justify-center [perspective:500px] [transform-style:preserve-3d] overflow-hidden">
        <NavigationButton
          direction="left"
          onClick={() => {
            haptic.trigger("selection");
            triggerInteractionPause();
            dispatch({ type: "PREV_SLIDE", total: images.length });
          }}
        />

        {images.map((item, i) => {
          const itemKey = typeof item === "string" ? item : item.light;
          return (
            <CarouselCard
              key={itemKey}
              src={getImageUrl(item)}
              index={i}
              active={effectiveActive}
              total={images.length}
              onClick={handleCardClick}
              className="w-[260px] sm:w-[290px] xl:w-auto xl:h-[85%] aspect-[1320/2868]"
            />
          );
        })}

        <NavigationButton
          direction="right"
          onClick={() => {
            haptic.trigger("selection");
            triggerInteractionPause();
            dispatch({ type: "NEXT_SLIDE", total: images.length });
          }}
        />

        {images.some((img) => typeof img !== "string") && (
          <ThemeToggle currentTheme={currentTheme} toggleTheme={toggleTheme} />
        )}

        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-50">
          {images.map((img, idx) => {
            const dotKey = typeof img === "string" ? img : img.light;
            return (
              <button
                key={`dot-${dotKey}`}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  if (idx !== normalizedActive) {
                    haptic.trigger("selection");
                  }
                  triggerInteractionPause();
                  dispatch({ type: "SET_ACTIVE", payload: idx });
                }}
                className={cn(
                  "h-2 rounded-full transition-[width,background-color] duration-300",
                  idx === normalizedActive
                    ? "bg-primary w-8"
                    : "bg-primary/20 w-2 hover:bg-primary/40",
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
