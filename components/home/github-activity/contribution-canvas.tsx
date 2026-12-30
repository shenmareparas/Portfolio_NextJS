"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import "@/components/ui/warm-tooltip.css";
import { WarmTooltipPortal } from "@/components/ui/warm-tooltip/tooltip-portal";
import { useWarmTooltipGroup } from "@/components/ui/warm-tooltip/use-warm-tooltip-group";
import type { GithubContributionData } from "@/types/github";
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
  const anchorRef = useRef<HTMLSpanElement>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const sizeRef = useRef<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const startTimeRef = useRef<number>(0);
  const lastReplayKeyRef = useRef<number>(replayKey);
  const hasEnteredViewRef = useRef<boolean>(false);

  const activeDateRef = useRef<string>("");

  const {
    id: tooltipId,
    mounted,
    current,
    state: tooltipState,
    swap,
    swapDuration,
    side,
    group,
    place,
    w,
    h,
    pop,
    presence,
    blur,
    arrowAt,
    setTextRef,
  } = useWarmTooltipGroup({
    delay: 0,
    warmWindow: 300,
    travel: 280,
    lean: 6,
  });

  const groupRef = useRef(group);
  useEffect(() => {
    groupRef.current = group;
  }, [group]);

  useEffect(() => {
    return () => {
      groupRef.current.reset();
    };
  }, []);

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
    if (replayKey !== lastReplayKeyRef.current) {
      lastReplayKeyRef.current = replayKey;
      startTimeRef.current = performance.now();
    } else if (isInView && !hasEnteredViewRef.current) {
      hasEnteredViewRef.current = true;
      startTimeRef.current = performance.now();
    }

    const mobile = window.matchMedia("(width < 48rem)");
    const resizeCanvas = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));

      if (
        sizeRef.current.width === w &&
        sizeRef.current.height === h &&
        canvas.width === Math.floor(w * dpr) &&
        canvas.height === Math.floor(h * dpr)
      )
        return false;
      sizeRef.current = { width: w, height: h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return true;
    };

    let frameId: number | null = null;
    const drawFrame = (now: number) => {
      frameId = null;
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
        compact: mobile.matches,
        ctx,
        width,
        height,
        data,
        palette,
        progress,
        pointer: pointerRef.current,
      });

      const anchor = anchorRef.current;
      if (hit && anchor) {
        const nextDate = hit.day.date;
        if (nextDate !== activeDateRef.current) {
          anchor.style.transform = `translate3d(${hit.x}px, ${hit.y}px, 0)`;
          activeDateRef.current = nextDate;
          const api = groupRef.current;
          api.show(
            {
              id: nextDate,
              trigger: anchor,
              content: formatDayTooltip(hit.day),
              side: "top",
              gap: 10,
              arrow: true,
              surfaceColor: "var(--popover)",
              inkColor: "var(--popover-foreground)",
              radius: 10,
              font: 12,
              px: 9,
              py: 6,
              popDuration: 160,
              popScale: 0.94,
              popBlur: 4,
              warmWindow: 300,
            },
            api.isWarm() ? "warm" : "cold",
          );
        }
      } else if (activeDateRef.current) {
        groupRef.current.hide(activeDateRef.current, false);
        activeDateRef.current = "";
      }

      if (!reducedMotion && isInView && progress < 1) {
        frameId = requestAnimationFrame(drawFrame);
      }
    };

    const scheduleFrame = () => {
      if (frameId !== null) return;
      frameId = requestAnimationFrame(drawFrame);
    };

    resizeCanvas();
    drawFrame(performance.now());

    const observer = new ResizeObserver(() => {
      if (resizeCanvas()) scheduleFrame();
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
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
    };
  }, [data, replayKey, isInView, isDark, reducedMotion]);

  const showPortal = tooltipState !== "closed" && current !== null && mounted;

  return (
    <div
      ref={stageRef}
      className="relative w-full aspect-[4/1] md:aspect-[16/3.5]"
    >
      <canvas
        ref={canvasRef}
        aria-label="GitHub contribution heatmap"
        className="absolute inset-0 h-full w-full block md:cursor-crosshair touch-pan-y"
      />
      <span
        ref={anchorRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-0 w-0"
      />
      {showPortal && (
        <WarmTooltipPortal
          id={tooltipId}
          current={current}
          side={side}
          swap={swap}
          swapDuration={swapDuration}
          place={place}
          w={w}
          h={h}
          pop={pop}
          presence={presence}
          blur={blur}
          arrowAt={arrowAt}
          onTextRef={setTextRef}
        />
      )}
    </div>
  );
}
