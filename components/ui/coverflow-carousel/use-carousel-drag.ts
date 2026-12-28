"use client";

import { useEffect, useRef, type RefObject } from "react";

const AXIS_LOCK_PX = 8;
const DISTANCE_THRESHOLD_PX = 56;
const FLICK_VELOCITY_PX_MS = 0.35;
const CLICK_SUPPRESS_MS = 320;
const DRAG_PIXELS_PER_SLIDE = 220;
const MAX_DRAG_OFFSET = 1.15;

interface UseCarouselDragOptions {
  containerRef: RefObject<HTMLDivElement | null>;
  total: number;
  onDragStart: () => void;
  onDragOffset: (offset: number) => void;
  onDragEnd: (delta: number) => void;
  onHoverChange: (hovered: boolean) => void;
}

interface DragTracking {
  active: boolean;
  pointerId: number;
  startX: number;
  startY: number;
  startTime: number;
  lastX: number;
  axis: "x" | "y" | null;
  captured: boolean;
}

export function useCarouselDrag({
  containerRef,
  total,
  onDragStart,
  onDragOffset,
  onDragEnd,
  onHoverChange,
}: UseCarouselDragOptions) {
  const suppressClickUntilRef = useRef(0);
  const callbacksRef = useRef({
    onDragStart,
    onDragOffset,
    onDragEnd,
    onHoverChange,
    total,
  });

  useEffect(() => {
    callbacksRef.current = {
      onDragStart,
      onDragOffset,
      onDragEnd,
      onHoverChange,
      total,
    };
  }, [onDragStart, onDragOffset, onDragEnd, onHoverChange, total]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const drag: DragTracking = {
      active: false,
      pointerId: -1,
      startX: 0,
      startY: 0,
      startTime: 0,
      lastX: 0,
      axis: null,
      captured: false,
    };

    const handlePointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== "touch") {
        callbacksRef.current.onHoverChange(true);
      }
    };

    const handlePointerLeave = (e: PointerEvent) => {
      if (e.pointerType !== "touch") {
        callbacksRef.current.onHoverChange(false);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (drag.active && drag.axis === "x" && e.cancelable) {
        e.preventDefault();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (callbacksRef.current.total <= 1) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;

      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-carousel-control]")) return;

      drag.active = true;
      drag.pointerId = e.pointerId;
      drag.startX = e.clientX;
      drag.startY = e.clientY;
      drag.lastX = e.clientX;
      drag.startTime = performance.now();
      drag.axis = null;
      drag.captured = false;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!drag.active || e.pointerId !== drag.pointerId) return;

      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      drag.lastX = e.clientX;

      if (!drag.axis) {
        if (Math.abs(dx) < AXIS_LOCK_PX && Math.abs(dy) < AXIS_LOCK_PX) {
          return;
        }
        if (Math.abs(dy) > Math.abs(dx)) {
          drag.active = false;
          drag.axis = "y";
          return;
        }
        drag.axis = "x";
        callbacksRef.current.onDragStart();
        if (e.pointerType !== "touch") {
          try {
            container.setPointerCapture(e.pointerId);
            drag.captured = true;
          } catch {}
        }
      }

      const rawOffset = -dx / DRAG_PIXELS_PER_SLIDE;
      const clampedOffset = Math.max(
        -MAX_DRAG_OFFSET,
        Math.min(MAX_DRAG_OFFSET, rawOffset),
      );
      callbacksRef.current.onDragOffset(clampedOffset);
    };

    const finishDrag = (e: PointerEvent, cancelled: boolean) => {
      if (!drag.active || e.pointerId !== drag.pointerId) return;
      const wasHorizontal = drag.axis === "x";
      const wasCaptured = drag.captured;
      drag.active = false;
      drag.axis = null;
      drag.captured = false;

      if (wasHorizontal) {
        if (wasCaptured) {
          try {
            container.releasePointerCapture(e.pointerId);
          } catch {}
        }
        suppressClickUntilRef.current = performance.now() + CLICK_SUPPRESS_MS;
      } else {
        return;
      }

      if (cancelled) {
        callbacksRef.current.onDragEnd(0);
        return;
      }

      const dx = drag.lastX - drag.startX;
      const elapsed = Math.max(1, performance.now() - drag.startTime);
      const velocity = Math.abs(dx) / elapsed;
      const isFlick = velocity >= FLICK_VELOCITY_PX_MS && Math.abs(dx) >= 24;
      const isFar = Math.abs(dx) >= DISTANCE_THRESHOLD_PX;

      if (isFlick || isFar) {
        callbacksRef.current.onDragEnd(dx < 0 ? 1 : -1);
      } else {
        callbacksRef.current.onDragEnd(0);
      }
    };

    const handlePointerUp = (e: PointerEvent) => finishDrag(e, false);
    const handlePointerCancel = (e: PointerEvent) => finishDrag(e, true);
    const handleLostPointerCapture = (e: PointerEvent) => {
      if (drag.captured) {
        finishDrag(e, true);
      }
    };

    container.addEventListener("pointerenter", handlePointerEnter);
    container.addEventListener("pointerleave", handlePointerLeave);
    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("touchmove", handleTouchMove, {
      passive: false,
    });
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerCancel);
    container.addEventListener("lostpointercapture", handleLostPointerCapture);

    return () => {
      container.removeEventListener("pointerenter", handlePointerEnter);
      container.removeEventListener("pointerleave", handlePointerLeave);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerCancel);
      container.removeEventListener(
        "lostpointercapture",
        handleLostPointerCapture,
      );
    };
  }, [containerRef]);

  return {
    shouldSuppressClick: () =>
      performance.now() < suppressClickUntilRef.current,
  };
}
