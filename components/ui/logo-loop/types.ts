import type React from "react";

export type LogoItem =
  | {
      node: React.ReactNode;
      title?: string;
      href?: string;
      hoverColor?: string;
      ariaLabel?: string;
    }
  | {
      src: string;
      alt?: string;
      title?: string;
      href?: string;
      hoverColor?: string;
      srcSet?: string;
      sizes?: string;
      width?: number;
      height?: number;
    };

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: "left" | "right" | "up" | "down";
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutWidth?: number;
  scaleOnHover?: boolean;
  layout?: "line" | "wave" | "arc" | "orbit";
  bend?: number;
  focus?: number;
  magnify?: number;
  tiltX?: number;
  tiltY?: number;
  step?: boolean;
  muted?: number;
  labels?: "none" | "inline" | "below" | "hover";
  draggable?: boolean;
  scrollBoost?: number;
  intro?: boolean;
  renderItem?: (item: LogoItem, key: React.Key) => React.ReactNode;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
  disableLinks?: boolean;
}

export interface Item {
  el: HTMLElement;
  copy: number;
  index: number;
  content: HTMLElement | null;
  tip: HTMLElement | null;
  center: number;
  size: number;
  cross: number;
  t: string;
  o: string;
  v: string;
  z: string;
  s: string;
  p: string;
}

export interface Geo {
  mode: "line" | "wave" | "arc" | "orbit";
  shift: number;
  uMin: number;
  uMax: number;
  lead: number;
  focus: number;
  focusSigma: number;
  magnify: number;
  magSigma: number;
  amp: number;
  k: number;
  R: number;
  sign: number;
  limit: number;
  C: number;
  alpha: number;
  depth: number;
  pf: number;
  tilted: boolean;
  tiltX: number;
  tiltY: number;
  m: number[];
  persp: number;
}

export interface DragState {
  id: number;
  x: number;
  y: number;
  active: boolean;
  samples: [number, number][];
  scale: number;
  anchor: number;
  offset: number;
}

export interface MoveState {
  from: number;
  delta: number;
  t: number;
  dur: number;
}

export interface SeekState {
  from: number;
  delta: number;
  t: number;
  dur: number;
}

export interface EngineConfig {
  speed: number;
  dirSign: number;
  hoverValue: number | undefined;
  vertical: boolean;
  layout: "line" | "wave" | "arc" | "orbit";
  bend: number;
  focus: number;
  magnify: number;
  tiltX: number;
  tiltY: number;
  step: boolean;
  draggable: boolean;
  scrollBoost: number;
  intro: boolean;
  scaleOnHover: boolean;
  labels: "none" | "inline" | "below" | "hover";
  links: boolean;
}

export interface EngineState {
  offset: number;
  velocity: number;
  period: number;
  length: number;
  box: [number, number];
  items: Item[];
  snaps: number[];
  pitch: number;
  crossMax: number;
  sizeMax: number;
  tipMax: number;
  geo: Geo | null;
  layout: { copies: number; primary: number };
  hovered: boolean;
  focused: boolean;
  pointer: [number, number] | null;
  pointerInside: boolean;
  mag: number;
  magU: number;
  magReady: boolean;
  drag: DragState | null;
  glide: boolean;
  suppressUntil: number;
  pressedAt: number;
  move: MoveState | null;
  hold: number;
  seek: SeekState | null;
  scrollVel: number;
  scrollY: number;
  scrollT: number;
  visible: boolean;
  introStart: number;
  introDone: boolean;
  itemMode: boolean;
  active: Item | null;
  selected: Item | null;
  selectedTimer: ReturnType<typeof setTimeout> | null;
  raf: number;
  last: number;
  reduced: boolean;
  destroyed: boolean;
}
