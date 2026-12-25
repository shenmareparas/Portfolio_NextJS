"use client";

import { useEffect, useMemo, useRef } from "react";
import "./lanyard.css";
import { createLanyardEngine, type LanyardEngine } from "./lanyard/engine";
import type { LanyardProps, LanyardSettings } from "./lanyard/types";

export type {
  LanyardAnchor,
  LanyardFinish,
  LanyardImageFit,
  LanyardMetal,
  LanyardOrientation,
  LanyardProps,
} from "./lanyard/types";

export function Lanyard({
  frontImage,
  backImage,
  imageFit = "cover",
  cardColor = "#ffffff",
  orientation = "portrait",
  finish = "glossy",
  cornerRadius = 0.3,
  size = 0.6,
  anchor = "center",
  strapLength = 0.5,
  strapImage,
  strapColor = "#111111",
  strapWidth = 0.65,
  metal = "silver",
  gravity = 1,
  damping = 0.5,
  elasticity = 0.5,
  breeze = 0.5,
  interactive = true,
  intro = true,
  className = "",
  style,
}: LanyardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<LanyardEngine | null>(null);

  const settings = useMemo<LanyardSettings>(
    () => ({
      frontImage,
      backImage,
      imageFit: imageFit === "contain" ? "contain" : "cover",
      cardColor,
      orientation: orientation === "landscape" ? "landscape" : "portrait",
      finish,
      cornerRadius,
      size,
      anchor,
      strapLength,
      strapImage,
      strapColor,
      strapWidth,
      metal,
      gravity,
      damping,
      elasticity,
      breeze,
      interactive,
      intro,
    }),
    [
      frontImage,
      backImage,
      imageFit,
      cardColor,
      orientation,
      finish,
      cornerRadius,
      size,
      anchor,
      strapLength,
      strapImage,
      strapColor,
      strapWidth,
      metal,
      gravity,
      damping,
      elasticity,
      breeze,
      interactive,
      intro,
    ],
  );

  const settingsRef = useRef<LanyardSettings>(settings);

  useEffect(() => {
    settingsRef.current = settings;
    engineRef.current?.apply();
  }, [settings]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    const engine = createLanyardEngine(container, settingsRef);
    engineRef.current = engine;
    return () => {
      engineRef.current = null;
      engine?.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={["lanyard", className].filter(Boolean).join(" ")}
      style={style}
    />
  );
}

export default Lanyard;
