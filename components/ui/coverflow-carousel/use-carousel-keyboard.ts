import { useEffect, useEffectEvent, type RefObject } from "react";

interface CarouselKeyboardControls {
  handleStep: (direction: 1 | -1) => void;
  handleSelect: (index: number) => void;
  handleTogglePlay: () => void;
  total: number;
  reducedMotion: boolean;
}

export function useCarouselKeyboard(
  containerRef: RefObject<HTMLDivElement | null>,
  controls: CarouselKeyboardControls,
) {
  const handleKeyDown = useEffectEvent((e: KeyboardEvent) => {
    const container = containerRef.current;
    if (!container) return;

    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    if (
      document.querySelector('[role="dialog"], dialog[open]') ||
      target?.closest("input, textarea, select, [contenteditable='true']")
    ) {
      return;
    }

    const isFocusedInside = !!target && container.contains(target);

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      controls.handleStep(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      controls.handleStep(1);
    } else if (isFocusedInside && e.key === "Home") {
      e.preventDefault();
      controls.handleSelect(0);
    } else if (isFocusedInside && e.key === "End") {
      e.preventDefault();
      controls.handleSelect(controls.total - 1);
    } else if (
      e.key === " " &&
      target === container &&
      !controls.reducedMotion &&
      controls.total > 1
    ) {
      e.preventDefault();
      controls.handleTogglePlay();
    }
  });

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
}
