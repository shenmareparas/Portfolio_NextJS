import type { CSSProperties, ReactElement, ReactNode } from "react";

export type WarmTooltipSide = "top" | "bottom" | "left" | "right";
export type WarmTooltipSize = "sm" | "md" | "lg";
export type WarmTooltipMode = "cold" | "warm" | "instant" | "move";

export interface WarmTooltipPayload {
  id: string;
  trigger: HTMLElement;
  content: ReactNode;
  shortcut?: ReactNode;
  side: WarmTooltipSide;
  gap: number;
  arrow: boolean;
  surfaceColor: string;
  inkColor: string;
  radius: number;
  font: number;
  px: number;
  py: number;
  popDuration: number;
  popScale: number;
  popBlur: number;
  warmWindow: number;
}

export interface WarmTooltipGroupHandle {
  reset: () => void;
}

export interface WarmTooltipGroupProps {
  delay?: number;
  warmWindow?: number;
  travel?: number;
  lean?: number;
  onWarmChange?: (warm: boolean) => void;
  children: ReactNode;
}

export interface WarmTooltipProps {
  content: ReactNode;
  shortcut?: ReactNode;
  children: ReactElement<{ "aria-describedby"?: string }>;
  side?: WarmTooltipSide;
  delay?: number;
  warmWindow?: number;
  surfaceColor?: string;
  inkColor?: string;
  size?: WarmTooltipSize;
  radius?: number;
  gap?: number;
  arrow?: boolean;
  popDuration?: number;
  popScale?: number;
  popBlur?: number;
  showFuse?: boolean;
  longPress?: number;
  disabled?: boolean;
  className?: string;
}

export interface WarmTooltipContextValue {
  id: string;
  delay: number;
  warmWindow: number;
  activeId: string | null;
  isWarm: () => boolean;
  show: (payload: WarmTooltipPayload, mode: WarmTooltipMode) => void;
  hide: (tooltipId: string, instant: boolean) => void;
  reset: () => void;
}

export interface WarmTooltipStyle extends CSSProperties {
  "--wt-surface"?: string;
  "--wt-ink"?: string;
  "--wt-radius"?: string;
  "--wt-font"?: string;
  "--wt-origin"?: string;
  "--wt-fuse-ms"?: string;
}
