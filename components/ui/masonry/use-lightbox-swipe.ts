import { useEffect, useEffectEvent, useRef, type RefObject } from "react";
import { triggerMobileHaptic } from "@/lib/haptics";

export function useLightboxSwipe(
  boxRef: RefObject<HTMLDialogElement | null>,
  count: number,
  onStep: (direction: 1 | -1) => void,
  onClose: () => void,
) {
  const step = useEffectEvent(onStep);
  const close = useEffectEvent(onClose);
  const swipeRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    dx: number;
    dy: number;
    axis: "x" | "y" | null;
  }>({ active: false, startX: 0, startY: 0, dx: 0, dy: 0, axis: null });

  useEffect(() => {
    const dialog = boxRef.current;
    if (!dialog) return;

    let resetTimer: ReturnType<typeof setTimeout> | null = null;
    const clearResetTimer = () => {
      if (resetTimer) {
        clearTimeout(resetTimer);
        resetTimer = null;
      }
    };

    const resetSwipeStyles = (animate: boolean) => {
      clearResetTimer();
      const img = dialog.querySelector<HTMLElement>("[data-box-image]");
      const backdrop = dialog.querySelector<HTMLElement>("[data-box-backdrop]");
      const clearStyles = () => {
        if (img) {
          img.style.transition = "";
          img.style.transform = "";
          img.style.transformOrigin = "";
        }
        if (backdrop) {
          backdrop.style.transition = "";
          backdrop.style.opacity = "";
        }
        resetTimer = null;
      };
      if (animate) {
        if (img) {
          img.style.transition =
            "transform 0.24s cubic-bezier(0.2, 0.8, 0.2, 1)";
          img.style.transform = "translate3d(0, 0, 0) scale(1)";
        }
        if (backdrop) {
          backdrop.style.transition = "opacity 0.24s ease";
          backdrop.style.opacity = "1";
        }
        resetTimer = setTimeout(clearStyles, 260);
      } else {
        clearStyles();
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) {
        if (swipeRef.current.active) resetSwipeStyles(true);
        swipeRef.current.active = false;
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target?.closest("[data-box-close]") ||
        target?.closest(".masonry-lightbox__button") ||
        target?.closest("a")
      ) {
        swipeRef.current.active = false;
        return;
      }
      const touch = event.touches[0];
      clearResetTimer();
      swipeRef.current = {
        active: true,
        startX: touch.clientX,
        startY: touch.clientY,
        dx: 0,
        dy: 0,
        axis: null,
      };
    };

    const onTouchMove = (event: TouchEvent) => {
      const s = swipeRef.current;
      if (!s.active || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const dx = touch.clientX - s.startX;
      const dy = touch.clientY - s.startY;
      s.dx = dx;
      s.dy = dy;

      if (!s.axis) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        s.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }

      const img = dialog.querySelector<HTMLElement>("[data-box-image]");
      const backdrop = dialog.querySelector<HTMLElement>("[data-box-backdrop]");

      if (s.axis === "x" && count > 1) {
        if (img) {
          img.style.transition = "none";
          img.style.transformOrigin = "center center";
          img.style.transform = `translate3d(${dx * 0.85}px, 0, 0)`;
        }
      } else if (s.axis === "y" && dy > 0) {
        const progress = Math.min(dy / 320, 1);
        const scale = 1 - progress * 0.12;
        if (img) {
          img.style.transition = "none";
          img.style.transformOrigin = "center center";
          img.style.transform = `translate3d(0, ${dy}px, 0) scale(${scale})`;
        }
        if (backdrop) {
          backdrop.style.transition = "none";
          backdrop.style.opacity = String(1 - progress * 0.7);
        }
      }
    };

    const onTouchEnd = () => {
      const s = swipeRef.current;
      if (!s.active) return;
      swipeRef.current.active = false;

      if (s.axis === "x" && count > 1 && Math.abs(s.dx) > 60) {
        resetSwipeStyles(false);
        triggerMobileHaptic("selection");
        step(s.dx < 0 ? 1 : -1);
      } else if (s.axis === "y" && s.dy > 100) {
        triggerMobileHaptic("light");
        close();
      } else if (s.axis) {
        resetSwipeStyles(true);
      }
    };

    const onTouchCancel = () => {
      if (!swipeRef.current.active) return;
      swipeRef.current.active = false;
      resetSwipeStyles(true);
    };

    dialog.addEventListener("touchstart", onTouchStart, { passive: true });
    dialog.addEventListener("touchmove", onTouchMove, { passive: true });
    dialog.addEventListener("touchend", onTouchEnd, { passive: true });
    dialog.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      clearResetTimer();
      dialog.removeEventListener("touchstart", onTouchStart);
      dialog.removeEventListener("touchmove", onTouchMove);
      dialog.removeEventListener("touchend", onTouchEnd);
      dialog.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [boxRef, count]);
}
