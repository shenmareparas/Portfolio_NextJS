"use client";

import React, { useEffect, useCallback, useRef, useReducer } from "react";
import { m } from "framer-motion";
import { GalleryItem } from "@/types/project";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import {
  MIN_SCALE,
  MAX_SCALE,
  SCALE_STEP,
  STRIP_ANIM_MS,
  createInitialLightboxState,
  lightboxReducer,
} from "./lightbox-reducer";
import { LightboxControls } from "./lightbox-controls";
import { LightboxStrip } from "./lightbox-strip";
import { useLightboxGestures } from "./use-lightbox-gestures";

interface LightboxModalProps {
  images: GalleryItem[];
  initialIdx: number;
  title: string;
  isDark: boolean;
  onClose: () => void;
}

export function LightboxModal({
  images,
  initialIdx,
  title,
  isDark,
  onClose,
}: LightboxModalProps) {
  const count = images.length;
  const [state, dispatch] = useReducer(
    lightboxReducer,
    initialIdx,
    createInitialLightboxState,
  );
  const {
    activeIdx,
    scale,
    position,
    isInteracting,
    stripOffset,
    isStripAnimating,
    dismissY,
    dismissProgress,
  } = state;

  const { trigger } = useMobileHaptics();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const imgWrapperRef = useRef<HTMLDivElement | null>(null);

  const scaleRef = useRef(1);
  const positionRef = useRef({ x: 0, y: 0 });
  const activeIdxRef = useRef(initialIdx);
  const stripOffsetRef = useRef(0);
  const isStripAnimatingRef = useRef(false);
  const isDragMovedRef = useRef(false);
  const lastTapRef = useRef<number>(0);
  const lastTapPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastTouchDoubleTapTimeRef = useRef<number>(0);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scaleRef.current = scale;
  }, [scale]);
  useEffect(() => {
    positionRef.current = position;
  }, [position]);
  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  const getImageSrc = useCallback(
    (item: GalleryItem) => {
      if (typeof item === "string") return item;
      return isDark ? item.dark : item.light;
    },
    [isDark],
  );

  const clampPosition = useCallback(
    (targetScale: number, pos: { x: number; y: number }) => {
      if (!viewportRef.current || targetScale <= 1) return { x: 0, y: 0 };
      const vw = viewportRef.current.clientWidth;
      const vh = viewportRef.current.clientHeight;
      const maxPanX = Math.max(0, (vw * targetScale - vw) / 2);
      const maxPanY = Math.max(0, (vh * targetScale - vh) / 2);
      return {
        x: Math.max(-maxPanX, Math.min(maxPanX, pos.x)),
        y: Math.max(-maxPanY, Math.min(maxPanY, pos.y)),
      };
    },
    [],
  );

  const resetZoom = useCallback(() => {
    scaleRef.current = 1;
    positionRef.current = { x: 0, y: 0 };
    dispatch({ type: "RESET_ZOOM" });
  }, []);

  const handleZoomIn = useCallback(() => {
    const next = Math.min(
      MAX_SCALE,
      Math.round((scaleRef.current + SCALE_STEP) * 10) / 10,
    );
    scaleRef.current = next;
    dispatch({ type: "SET_SCALE", scale: next });
    trigger("light");
  }, [trigger]);

  const handleZoomOut = useCallback(() => {
    const next = Math.max(
      MIN_SCALE,
      Math.round((scaleRef.current - SCALE_STEP) * 10) / 10,
    );
    scaleRef.current = next;
    if (next <= 1) {
      positionRef.current = { x: 0, y: 0 };
      dispatch({ type: "SET_ZOOM", scale: next, position: { x: 0, y: 0 } });
    } else {
      const clamped = clampPosition(next, positionRef.current);
      positionRef.current = clamped;
      dispatch({ type: "SET_ZOOM", scale: next, position: clamped });
    }
    trigger("light");
  }, [trigger, clampPosition]);

  const navigateTo = useCallback(
    (newIdx: number, direction: "prev" | "next") => {
      if (isStripAnimatingRef.current || count <= 1) return;
      const vw = viewportRef.current?.clientWidth ?? window.innerWidth;
      const targetOffset = direction === "prev" ? vw : -vw;

      isStripAnimatingRef.current = true;
      stripOffsetRef.current = targetOffset;
      dispatch({ type: "NAVIGATE_START", stripOffset: targetOffset });
      trigger("selection");

      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      navTimerRef.current = setTimeout(() => {
        isStripAnimatingRef.current = false;
        stripOffsetRef.current = 0;
        activeIdxRef.current = newIdx;
        scaleRef.current = 1;
        positionRef.current = { x: 0, y: 0 };
        dispatch({ type: "NAVIGATE_END", newIdx });
      }, STRIP_ANIM_MS);
    },
    [count, trigger],
  );

  const actionsRef = useRef({
    handleClose: onClose,
    handleZoomIn,
    handleZoomOut,
    resetZoom,
    clampPosition,
    trigger,
    navigateTo,
    count,
  });

  useEffect(() => {
    actionsRef.current = {
      handleClose: onClose,
      handleZoomIn,
      handleZoomOut,
      resetZoom,
      clampPosition,
      trigger,
      navigateTo,
      count,
    };
  }, [
    onClose,
    handleZoomIn,
    handleZoomOut,
    resetZoom,
    clampPosition,
    trigger,
    navigateTo,
    count,
  ]);

  useLightboxGestures({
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
  });

  useEffect(() => {
    return () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const handleImageDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (Date.now() - lastTouchDoubleTapTimeRef.current < 700) {
        return;
      }
      const vp = viewportRef.current;
      if (!vp) return;
      const rect = vp.getBoundingClientRect();
      const tapX = e.clientX - rect.left - rect.width / 2;
      const tapY = e.clientY - rect.top - rect.height / 2;
      if (scaleRef.current > 1) {
        resetZoom();
        trigger("selection");
      } else {
        const targetScale = 2.4;
        const targetPos = clampPosition(targetScale, {
          x: -tapX * (targetScale - 1),
          y: -tapY * (targetScale - 1),
        });
        scaleRef.current = targetScale;
        positionRef.current = targetPos;
        dispatch({ type: "SET_ZOOM", scale: targetScale, position: targetPos });
        trigger("selection");
      }
    },
    [clampPosition, resetZoom, trigger],
  );

  const prevIdx = (activeIdx - 1 + count) % count;
  const nextIdx = (activeIdx + 1) % count;
  const bgOpacity = Math.max(0.2, 0.95 - dismissProgress * 0.7);

  return (
    <m.div
      ref={modalRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      style={{
        backgroundColor: `rgba(0,0,0,${bgOpacity})`,
        transition: isInteracting ? "none" : "background-color 0.25s ease-out",
      }}
      className="fixed inset-0 z-[999] backdrop-blur-md select-none overflow-hidden touch-none"
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen screenshot view"
    >
      <LightboxControls
        scale={scale}
        imagesCount={count}
        selectedIdx={activeIdx}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onResetZoom={resetZoom}
        onClose={onClose}
        onPrev={() => {
          if (!isStripAnimatingRef.current) navigateTo(prevIdx, "prev");
        }}
        onNext={() => {
          if (!isStripAnimatingRef.current) navigateTo(nextIdx, "next");
        }}
      />
      <LightboxStrip
        viewportRef={viewportRef}
        imgWrapperRef={imgWrapperRef}
        scale={scale}
        position={position}
        isInteracting={isInteracting}
        dismissY={dismissY}
        dismissProgress={dismissProgress}
        stripOffset={stripOffset}
        isStripAnimating={isStripAnimating}
        images={images}
        activeIdx={activeIdx}
        prevIdx={prevIdx}
        nextIdx={nextIdx}
        count={count}
        title={title}
        getImageSrc={getImageSrc}
        onImageDoubleClick={handleImageDoubleClick}
      />
    </m.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// VerticalGallery — thumbnail grid + lightbox portal
// ─────────────────────────────────────────────────────────────────────────────
