import type React from "react";

export const SMOOTH_TAU = 0.25;
export const GLIDE_TAU = 0.8;
export const DRAG_THRESHOLD = 6;
export const MAX_FLING = 4000;
export const INTRO_TIME = 0.7;
export const INTRO_STAGGER = 0.45;
export const HALF_SQRT_PI = Math.sqrt(Math.PI) / 2;

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export const toCssLength = (
  value: number | string | undefined,
): string | undefined =>
  typeof value === "number" ? `${value}px` : (value ?? undefined);

export const erf = (x: number): number => {
  const a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t *
      Math.exp(-a * a);
  return x < 0 ? -y : y;
};

export const easeInOut = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOut = (t: number): number => 1 - Math.pow(1 - t, 3);

export const smootherstep = (t: number): number =>
  t * t * t * (t * (t * 6 - 15) + 10);

export const fadeMask = (
  size: number,
  vertical: boolean,
): string | undefined => {
  const span = clamp(size, 0, 0.5) * 100;
  if (span <= 0) return undefined;
  const stops: string[] = [];
  for (let i = 0; i <= 12; i++) {
    stops.push(
      `rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${((span * i) / 12).toFixed(3)}%`,
    );
  }
  for (let i = 12; i >= 0; i--) {
    stops.push(
      `rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${(100 - (span * i) / 12).toFixed(3)}%`,
    );
  }
  return `linear-gradient(${vertical ? "to bottom" : "to right"}, ${stops.join(", ")})`;
};

export const rotationMatrix = (degX: number, degY: number): number[] => {
  const a = (degX * Math.PI) / 180;
  const b = (degY * Math.PI) / 180;
  const ca = Math.cos(a);
  const sa = Math.sin(a);
  const cb = Math.cos(b);
  const sb = Math.sin(b);
  return [cb, 0, sb, sa * sb, ca, -sa * cb, -ca * sb, sa, ca * cb];
};

export const unproject = (
  m: number[],
  depth: number,
  sx: number,
  sy: number,
): [number, number] | null => {
  const den = m[8] * depth - m[2] * sx - m[5] * sy;
  if (den <= 1e-6) return null;
  const t = (m[8] * depth) / den;
  if (t <= 0) return null;
  const qx = t * sx;
  const qy = t * sy;
  const qz = depth * (1 - t);
  return [m[0] * qx + m[3] * qy + m[6] * qz, m[1] * qx + m[4] * qy + m[7] * qz];
};

export const project = (
  m: number[],
  depth: number,
  px: number,
  py: number,
): [number, number] => {
  const k = depth / (depth - (m[6] * px + m[7] * py));
  return [(m[0] * px + m[1] * py) * k, (m[3] * px + m[4] * py) * k];
};

export const computeDirSign = (
  vertical: boolean,
  direction: string,
): number => {
  if (vertical) return direction === "up" ? 1 : -1;
  return direction !== "right" ? 1 : -1;
};

export const computeHoverValue = (
  hoverSpeed?: number,
  pauseOnHover?: boolean,
): number | undefined => {
  if (hoverSpeed !== undefined) return hoverSpeed;
  if (pauseOnHover === false) return undefined;
  return 0;
};

export const computeContainerStyle = (
  vertical: boolean,
  width: number | string | undefined,
  gap: number,
  logoHeight: number,
  muted: number,
  fadeOut: boolean,
  fadeOutWidth: number,
  style?: React.CSSProperties,
): React.CSSProperties => {
  const mask = fadeOut ? fadeMask(fadeOutWidth, vertical) : undefined;
  const amount = clamp(muted, 0, 1);
  const cssWidth = vertical
    ? toCssLength(width) === "100%"
      ? undefined
      : toCssLength(width)
    : (toCssLength(width) ?? "100%");

  return {
    width: cssWidth,
    ["--logoloop-gap" as string]: `${gap}px`,
    ["--logoloop-logoHeight" as string]: `${logoHeight}px`,
    ...(amount > 0 && {
      ["--logoloop-gray" as string]: Math.min(1, amount * 2).toFixed(3),
      ["--logoloop-dim" as string]: (1 - amount * 0.6).toFixed(3),
    }),
    ...(mask && { WebkitMaskImage: mask, maskImage: mask }),
    ...style,
  };
};
