"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import type { GithubContributionData } from "@/types/github";
import type { HoverHit } from "./canvas-types";
import { getPalette } from "./palette";
import { drawGridScene, GRID_DURATION_MS } from "./scenes/scene-grid";
import { formatDayTooltip } from "./stats";

interface ContributionCanvasProps {
  data: GithubContributionData;
  replayKey: number;
  isInView: boolean;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function ContributionCanvas({
  data,
  replayKey,
  isInView,
}: ContributionCanvasProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const sizeRef = useRef<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const startTimeRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const [tooltip, setTooltip] = useState<HoverHit | null>(null);
  const tooltipKeyRef = useRef<string>("");

  const { resolvedTheme } = useTheme();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const palette = getPalette(isDark);
    startTimeRef.current = performance.now();

    const resizeCanvas = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));

      sizeRef.current = { width: w, height: h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      const { width, height } = sizeRef.current;
      if (width <= 1 || height <= 1) return;

      const elapsedMs = reducedMotion
        ? GRID_DURATION_MS
        : isInView
          ? Math.max(0, now - startTimeRef.current)
          : 0;
      const progress = reducedMotion
        ? 1
        : isInView
          ? Math.min(1, elapsedMs / GRID_DURATION_MS)
          : 0;

      ctx.clearRect(0, 0, width, height);
      const hit = drawGridScene({
        ctx,
        width,
        height,
        data,
        palette,
        progress,
        pointer: pointerRef.current,
      });

      const clampedHit = hit
        ? {
            ...hit,
            x: Math.max(96, Math.min(Math.max(96, width - 96), hit.x)),
          }
        : null;

      const nextKey = clampedHit
        ? `${clampedHit.day.date}:${Math.round(clampedHit.x)}:${Math.round(clampedHit.y)}`
        : "";
      if (nextKey !== tooltipKeyRef.current) {
        tooltipKeyRef.current = nextKey;
        setTooltip(clampedHit);
      }

      if (!reducedMotion && isInView && progress < 1) {
        rafRef.current = requestAnimationFrame(drawFrame);
      } else {
        rafRef.current = null;
      }
    };

    const scheduleFrame = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(drawFrame);
    };

    resizeCanvas();
    drawFrame(performance.now());

    const observer = new ResizeObserver(() => {
      resizeCanvas();
      scheduleFrame();
    });
    observer.observe(stage);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
      scheduleFrame();
    };

    const onPointerLeave = () => {
      pointerRef.current = null;
      scheduleFrame();
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    return () => {
      observer.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [data, replayKey, isInView, isDark, reducedMotion]);

  return (
    <div
      ref={stageRef}
      className="relative w-full aspect-[16/5.2] sm:aspect-[16/3.9] md:aspect-[16/3.5]"
    >
      <canvas
        ref={canvasRef}
        aria-label="GitHub contribution heatmap for the past year"
        className="absolute inset-0 h-full w-full block md:cursor-crosshair touch-pan-y"
      />

      {tooltip && (
        <div
          role="tooltip"
          className="pointer-events-none absolute top-0 left-0 z-20 rounded-full bg-foreground px-3 py-1 font-mono text-[11px] font-medium text-background shadow-md whitespace-nowrap"
          style={{
            transform: `translate3d(${tooltip.x}px, ${tooltip.y}px, 0) translate(-50%, calc(-100% - 10px))`,
          }}
        >
          {formatDayTooltip(tooltip.day)}
        </div>
      )}
    </div>
  );
}
