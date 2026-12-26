"use client";

import { useEffect, useRef } from "react";
import { mountBeams } from "./beams-engine";
import type { BeamsProps, ResolvedBeamsSettings } from "./beams-shaders";
import "./beams.css";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function Beams({
  color = "#ffffff",
  beamWidth = 140,
  rotation = 30,
  speed = 1,
  waveLength = 233,
  depth = 1,
  sharpness = 0.6,
  twist = 0,
  fillLight = 0.3,
  glow = 0.6,
  brightness = 1.6,
  variation = 0,
  grain = 0.35,
  quality = 0.75,
  mouseInteraction = true,
  mouseStrength = 1,
  intro = true,
  fade = 0,
  opacity = 1,
  lightMode = false,
  backgroundColor,
  paused = false,
  dpr,
  className = "",
  style,
  ...rest
}: BeamsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wakeRef = useRef<(() => void) | null>(null);

  const settings: ResolvedBeamsSettings = {
    color: String(color),
    beamWidth: Math.max(8, beamWidth),
    rotation,
    speed,
    waveLength: Math.max(20, waveLength),
    depth: Math.max(0, depth),
    sharpness: clamp(sharpness, 0, 1),
    twist: clamp(twist, 0, 2),
    fillLight: clamp(fillLight, 0, 1.5),
    glow: Math.max(0, glow),
    brightness: Math.max(0, brightness),
    variation: Number(variation) || 0,
    grain: Math.max(0, grain),
    quality: clamp(quality, 0.25, 1),
    mouseInteraction,
    mouseStrength: Math.max(0, mouseStrength),
    intro,
    fade: clamp(fade, 0, 1),
    opacity: clamp(opacity, 0, 1),
    lightMode,
    paused,
    dpr,
  };

  const settingsRef = useRef<ResolvedBeamsSettings>(settings);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    return mountBeams(container, canvas, settingsRef, wakeRef);
  }, []);

  useEffect(() => {
    settingsRef.current = settings;
    wakeRef.current?.();
  });

  return (
    <div
      ref={containerRef}
      className={`beams-container${className ? ` ${className}` : ""}`}
      style={
        backgroundColor ? { background: backgroundColor, ...style } : style
      }
      {...rest}
    >
      <canvas ref={canvasRef} className="beams-canvas" aria-hidden="true" />
    </div>
  );
}

export default Beams;
