"use client";

import { useEffect, useRef } from "react";
import { mountGradientASCII } from "./gradient-ascii-engine";
import {
  CLICK_EFFECTS,
  DEFAULT_CHARACTERS,
  DEFAULT_COLORS,
  DEFAULT_FONT,
  MAX_COLORS,
  SHAPES,
  type GradientASCIIProps,
  type ResolvedGradientASCIISettings,
} from "./gradient-ascii-shaders";
import "./gradient-ascii.css";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function GradientASCII({
  colors = DEFAULT_COLORS,
  shape = "horizon",
  characters = DEFAULT_CHARACTERS,
  cellSize = 18,
  density = 0.8,
  glyphOpacity = 0.85,
  glow = 0.2,
  depthOfField = 0,
  flicker = 0.2,
  softness = 0.5,
  scale = 1,
  flow = 0.5,
  speed = 1,
  gradientOpacity = 0.9,
  grain = 0.08,
  variation = 0,
  mouseInteraction = true,
  scrambleRadius = 0.1,
  clickEffect = "wave",
  intro = true,
  lightMode = false,
  fontFamily = DEFAULT_FONT,
  dpr,
  className = "",
  style,
  ...rest
}: GradientASCIIProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wakeRef = useRef<(() => void) | null>(null);

  const palette = (
    Array.isArray(colors) && colors.length ? colors : DEFAULT_COLORS
  ).slice(0, MAX_COLORS);

  const settings: ResolvedGradientASCIISettings = {
    colors: palette.length > 1 ? palette : [palette[0], palette[0]],
    shape: SHAPES[shape] ?? 0,
    characters: characters || DEFAULT_CHARACTERS,
    cellSize: clamp(cellSize, 6, 64),
    density: clamp(density, 0, 1),
    glyphOpacity: clamp(glyphOpacity, 0, 1),
    glow: clamp(glow, 0, 2),
    depthOfField: clamp(depthOfField, 0, 1),
    flicker: clamp(flicker, 0, 1),
    softness: clamp(softness, 0, 1),
    scale: clamp(scale, 0.4, 2.5),
    flow: clamp(flow, 0, 2),
    speed: Math.max(0, speed),
    gradientOpacity: clamp(gradientOpacity, 0, 1),
    grain: clamp(grain, 0, 0.4),
    variation: Math.max(0, variation),
    mouseInteraction,
    scrambleRadius: clamp(scrambleRadius, 0.02, 0.4),
    clickEffect: CLICK_EFFECTS[clickEffect] ?? 1,
    intro,
    lightMode,
    fontFamily: fontFamily || DEFAULT_FONT,
    dpr,
  };

  const settingsRef = useRef<ResolvedGradientASCIISettings>(settings);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    return mountGradientASCII(container, canvas, settingsRef, wakeRef);
  }, []);

  useEffect(() => {
    settingsRef.current = settings;
    wakeRef.current?.();
  });

  return (
    <div
      ref={containerRef}
      className={`gradient-ascii-container${className ? ` ${className}` : ""}`}
      style={style}
      {...rest}
    >
      <canvas
        ref={canvasRef}
        className="gradient-ascii-canvas"
        aria-hidden="true"
      />
    </div>
  );
}

export default GradientASCII;
