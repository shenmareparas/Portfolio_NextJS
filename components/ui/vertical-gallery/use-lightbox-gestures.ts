"use client";

import { useEffect } from "react";
import type React from "react";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import {
  MIN_SCALE,
  MAX_SCALE,
  STRIP_ANIM_MS,
  LightboxAction,
} from "./lightbox-reducer";

interface UseLightboxGesturesParams {
  modalRef: React.RefObject<HTMLDivElement | null>;
  viewportRef: React.RefObject<HTMLDivElement | null>;
  imgWrapperRef: React.RefObject<HTMLDivElement | null>;
  scaleRef: React.RefObject<number>;
  positionRef: React.RefObject<{ x: number; y: number }>;
  activeIdxRef: React.RefObject<number>;
  stripOffsetRef: React.RefObject<number>;
  isStripAnimatingRef: React.RefObject<boolean>;
  isDragMovedRef: React.RefObject<boolean>;
  lastTapRef: React.RefObject<number>;
  lastTapPosRef: React.RefObject<{ x: number; y: number }>;
  lastTouchDoubleTapTimeRef: React.RefObject<number>;
  actionsRef: React.RefObject<{
    handleClose: () => void;
    handleZoomIn: () => void;
    handleZoomOut: () => void;
    resetZoom: () => void;
    clampPosition: (
      targetScale: number,
      pos: { x: number; y: number },
    ) => { x: number; y: number };
    trigger: ReturnType<typeof useMobileHaptics>["trigger"];
    navigateTo: (newIdx: number, direction: "prev" | "next") => void;
    count: number;
  }>;
  dispatch: React.Dispatch<LightboxAction>;
}

export function useLightboxGestures({
  modalRef,
  viewportRef,
  imgWrapperRef,
  scaleRef,
  positionRef,
  activeIdxRef,
  stripOffsetRef,
  isStripAnimatingRef,
  isDragMovedRef,
  lastTapRef,
  lastTapPosRef,
  lastTouchDoubleTapTimeRef,
  actionsRef,
  dispatch,
}: UseLightboxGesturesParams) {
  // Body scroll lock + keyboard shortcuts
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      const a = actionsRef.current;
      const idx = activeIdxRef.current;
      const c = a.count;
      if (e.key === "Escape") {
        if (scaleRef.current > 1) a.resetZoom();
        else a.handleClose();
      } else if (e.key === "ArrowLeft" && scaleRef.current === 1) {
        a.navigateTo((idx - 1 + c) % c, "prev");
      } else if (e.key === "ArrowRight" && scaleRef.current === 1) {
        a.navigateTo((idx + 1) % c, "next");
      } else if (e.key === "+" || e.key === "=") {
        a.handleZoomIn();
      } else if (e.key === "-" || e.key === "_") {
        a.handleZoomOut();
      } else if (e.key === "0") {
        a.resetZoom();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [actionsRef, activeIdxRef, scaleRef]);

  // Non-passive wheel zoom + iOS gesture prevention
  useEffect(() => {
    const modalEl = modalRef.current;
    if (!modalEl) return;

    const handleNativeWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const sensitivity = e.ctrlKey ? 0.0085 : 0.003;
      const delta = -e.deltaY * sensitivity;
      const next = Math.min(
        MAX_SCALE,
        Math.max(MIN_SCALE, Math.round((scaleRef.current + delta) * 100) / 100),
      );
      scaleRef.current = next;
      if (next <= 1) {
        positionRef.current = { x: 0, y: 0 };
        dispatch({ type: "SET_ZOOM", scale: 1, position: { x: 0, y: 0 } });
      } else {
        const clamped = actionsRef.current.clampPosition(
          next,
          positionRef.current,
        );
        positionRef.current = clamped;
        dispatch({ type: "SET_ZOOM", scale: next, position: clamped });
      }
    };

    const preventGesture = (e: Event) => e.preventDefault();

    modalEl.addEventListener("wheel", handleNativeWheel, { passive: false });
    modalEl.addEventListener("gesturestart", preventGesture, {
      passive: false,
    });
    modalEl.addEventListener("gesturechange", preventGesture, {
      passive: false,
    });
    modalEl.addEventListener("gestureend", preventGesture, { passive: false });

    return () => {
      modalEl.removeEventListener("wheel", handleNativeWheel);
      modalEl.removeEventListener("gesturestart", preventGesture);
      modalEl.removeEventListener("gesturechange", preventGesture);
      modalEl.removeEventListener("gestureend", preventGesture);
    };
  }, [actionsRef, dispatch, modalRef, positionRef, scaleRef]);

  // Main pointer-gesture engine
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const activePointers = new Map<number, { x: number; y: number }>();
    let pinchStartDistance = 0;
    let pinchStartScale = 1;
    let pinchStartFocal = { x: 0, y: 0 };
    let pinchStartPosition = { x: 0, y: 0 };
    let panStartPos = { x: 0, y: 0 };
    let panStartPointer = { x: 0, y: 0 };
    let dismissDistY = 0;
    type GT = "none" | "swipe-x" | "dismiss-y" | "pinch";
    let gestureType: GT = "none";
    let lastMoveTime = 0;
    let lastMoveX = 0;
    let velocityX = 0;
    let pointerDownTime = 0;

    const getDistance = (
      p1: { x: number; y: number },
      p2: { x: number; y: number },
    ) => Math.hypot(p1.x - p2.x, p1.y - p2.y);

    const getCenter = (
      p1: { x: number; y: number },
      p2: { x: number; y: number },
    ) => ({
      x: (p1.x + p2.x) / 2,
      y: (p1.y + p2.y) / 2,
    });

    const snapStripBack = () => {
      isStripAnimatingRef.current = true;
      stripOffsetRef.current = 0;
      dispatch({ type: "SNAP_STRIP_START" });
      setTimeout(() => {
        isStripAnimatingRef.current = false;
        dispatch({ type: "SNAP_STRIP_END" });
      }, STRIP_ANIM_MS);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isStripAnimatingRef.current) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (e.pointerType === "touch" && activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        pinchStartDistance = getDistance(pts[0], pts[1]);
        pinchStartScale = scaleRef.current;
        pinchStartPosition = { ...positionRef.current };
        const rect = viewport.getBoundingClientRect();
        const center = getCenter(pts[0], pts[1]);
        pinchStartFocal = {
          x: center.x - rect.left - rect.width / 2,
          y: center.y - rect.top - rect.height / 2,
        };
        gestureType = "pinch";
        isDragMovedRef.current = true;
        dispatch({ type: "SET_INTERACTING", isInteracting: true });
        return;
      }

      if (activePointers.size === 1) {
        pointerDownTime = Date.now();
        isDragMovedRef.current = false;
        panStartPointer = { x: e.clientX, y: e.clientY };
        panStartPos = { ...positionRef.current };
        gestureType = "none";
        dismissDistY = 0;
        velocityX = 0;
        lastMoveTime = Date.now();
        lastMoveX = e.clientX;
        if (scaleRef.current > 1)
          dispatch({ type: "SET_INTERACTING", isInteracting: true });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (
        e.pointerType === "touch" &&
        activePointers.size === 2 &&
        pinchStartDistance > 0
      ) {
        const pts = Array.from(activePointers.values());
        const currentDistance = getDistance(pts[0], pts[1]);
        const center = getCenter(pts[0], pts[1]);
        const rect = viewport.getBoundingClientRect();
        const currentFocal = {
          x: center.x - rect.left - rect.width / 2,
          y: center.y - rect.top - rect.height / 2,
        };

        const rawScale =
          pinchStartScale * (currentDistance / pinchStartDistance);
        const rubbered =
          rawScale > MAX_SCALE
            ? MAX_SCALE + (rawScale - MAX_SCALE) * 0.25
            : rawScale;
        const newScale = Math.max(
          MIN_SCALE,
          Math.min(MAX_SCALE + 0.5, rubbered),
        );

        const scaleRatio = newScale / pinchStartScale;
        const newX =
          currentFocal.x -
          (pinchStartFocal.x - pinchStartPosition.x) * scaleRatio;
        const newY =
          currentFocal.y -
          (pinchStartFocal.y - pinchStartPosition.y) * scaleRatio;

        scaleRef.current = newScale;
        positionRef.current = { x: newX, y: newY };
        dispatch({
          type: "SET_ZOOM",
          scale: newScale,
          position: { x: newX, y: newY },
        });
        isDragMovedRef.current = true;
        return;
      }

      if (activePointers.size !== 1) return;

      const dx = e.clientX - panStartPointer.x;
      const dy = e.clientY - panStartPointer.y;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);
      const now = Date.now();
      const dt = now - lastMoveTime;
      if (dt > 0) velocityX = (e.clientX - lastMoveX) / dt;
      lastMoveTime = now;
      lastMoveX = e.clientX;

      if (absDx > 16 || absDy > 16) isDragMovedRef.current = true;

      if (scaleRef.current > 1) {
        if (absDx > 10 || absDy > 10) {
          isDragMovedRef.current = true;
          positionRef.current = {
            x: panStartPos.x + dx,
            y: panStartPos.y + dy,
          };
          dispatch({
            type: "SET_POSITION",
            position: { x: panStartPos.x + dx, y: panStartPos.y + dy },
          });
        }
        return;
      }

      if (e.pointerType !== "touch") return;

      if (gestureType === "none") {
        if (absDx > absDy && absDx > 16) {
          gestureType = "swipe-x";
          dispatch({ type: "SET_INTERACTING", isInteracting: true });
        } else if (dy > 0 && absDy > absDx && absDy > 16) {
          gestureType = "dismiss-y";
          dispatch({ type: "SET_INTERACTING", isInteracting: true });
        }
      }

      if (gestureType === "swipe-x" && actionsRef.current.count > 1) {
        stripOffsetRef.current = dx;
        dispatch({ type: "SET_STRIP_OFFSET", offset: dx });
      } else if (gestureType === "dismiss-y") {
        dismissDistY = dy;
        const progress = Math.min(1, Math.abs(dy) / 280);
        dispatch({
          type: "SET_DISMISS",
          dismissY: dy,
          dismissProgress: progress,
        });
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      activePointers.delete(e.pointerId);

      if (e.pointerType === "touch" && activePointers.size === 1) {
        const remaining = Array.from(activePointers.values())[0];
        panStartPointer = { x: remaining.x, y: remaining.y };
        panStartPos = { ...positionRef.current };
        gestureType = "none";
        pinchStartDistance = 0;
        return;
      }

      if (activePointers.size > 0) return;

      if (e.pointerType === "touch" && gestureType === "none") {
        const dxFromStart = Math.abs(e.clientX - panStartPointer.x);
        const dyFromStart = Math.abs(e.clientY - panStartPointer.y);
        const touchDuration = Date.now() - pointerDownTime;
        const isQuickTap =
          touchDuration < 350 && dxFromStart < 24 && dyFromStart < 24;

        if (isQuickTap) {
          const now = Date.now();
          const timeDiff = now - lastTapRef.current;
          const distFromLast = Math.hypot(
            e.clientX - lastTapPosRef.current.x,
            e.clientY - lastTapPosRef.current.y,
          );

          if (timeDiff < 400 && timeDiff > 40 && distFromLast < 45) {
            lastTouchDoubleTapTimeRef.current = Date.now();
            lastTapRef.current = 0;
            gestureType = "none";

            const rect = viewport.getBoundingClientRect();
            const tapX = e.clientX - rect.left - rect.width / 2;
            const tapY = e.clientY - rect.top - rect.height / 2;

            if (scaleRef.current > 1.05) {
              dispatch({ type: "SET_INTERACTING", isInteracting: false });
              actionsRef.current.resetZoom();
              actionsRef.current.trigger("selection");
            } else {
              dispatch({ type: "SET_INTERACTING", isInteracting: false });
              const targetScale = 2.4;
              const targetPos = actionsRef.current.clampPosition(targetScale, {
                x: -tapX * (targetScale - 1),
                y: -tapY * (targetScale - 1),
              });
              scaleRef.current = targetScale;
              positionRef.current = targetPos;
              dispatch({
                type: "SET_ZOOM",
                scale: targetScale,
                position: targetPos,
              });
              actionsRef.current.trigger("selection");
            }
            return;
          }

          lastTapRef.current = now;
          lastTapPosRef.current = { x: e.clientX, y: e.clientY };
        }
      }

      dispatch({ type: "SET_INTERACTING", isInteracting: false });

      if (gestureType === "swipe-x") {
        const currentOffset = stripOffsetRef.current;
        const vw = viewport.clientWidth;
        const shouldNavigate =
          Math.abs(currentOffset) > vw * 0.3 || Math.abs(velocityX) > 0.4;
        const c = actionsRef.current.count;

        if (shouldNavigate && currentOffset > 0) {
          actionsRef.current.navigateTo(
            (activeIdxRef.current - 1 + c) % c,
            "prev",
          );
        } else if (shouldNavigate && currentOffset < 0) {
          actionsRef.current.navigateTo((activeIdxRef.current + 1) % c, "next");
        } else {
          snapStripBack();
        }
      } else if (gestureType === "dismiss-y") {
        if (Math.abs(dismissDistY) > 90) {
          actionsRef.current.trigger("light");
          actionsRef.current.handleClose();
          return;
        }
        dispatch({ type: "RESET_DISMISS" });
        dismissDistY = 0;
      } else if (gestureType === "pinch") {
        const targetScale = Math.min(
          MAX_SCALE,
          Math.max(MIN_SCALE, scaleRef.current),
        );

        if (targetScale <= 1) {
          scaleRef.current = 1;
          positionRef.current = { x: 0, y: 0 };
          dispatch({ type: "SET_ZOOM", scale: 1, position: { x: 0, y: 0 } });
        } else {
          scaleRef.current = targetScale;
          const clamped = actionsRef.current.clampPosition(
            targetScale,
            positionRef.current,
          );
          positionRef.current = clamped;
          dispatch({ type: "SET_ZOOM", scale: targetScale, position: clamped });
        }
      } else {
        if (scaleRef.current <= 1) {
          dispatch({ type: "RESET_DISMISS" });
          positionRef.current = { x: 0, y: 0 };
          dispatch({ type: "SET_POSITION", position: { x: 0, y: 0 } });
        } else {
          const clamped = actionsRef.current.clampPosition(
            scaleRef.current,
            positionRef.current,
          );
          positionRef.current = clamped;
          dispatch({ type: "SET_POSITION", position: clamped });
        }
      }

      gestureType = "none";
      pinchStartDistance = 0;
    };

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);

    return () => {
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerUp);
      viewport.removeEventListener("pointercancel", onPointerUp);
    };
  }, [
    actionsRef,
    dispatch,
    imgWrapperRef,
    isDragMovedRef,
    isStripAnimatingRef,
    lastTapPosRef,
    lastTapRef,
    lastTouchDoubleTapTimeRef,
    positionRef,
    scaleRef,
    stripOffsetRef,
    viewportRef,
    activeIdxRef,
  ]);
}
