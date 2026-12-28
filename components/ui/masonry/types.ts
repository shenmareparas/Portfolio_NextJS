import type { CSSProperties, MouseEvent } from "react";

export type MasonryAnimateFrom =
  "bottom" | "top" | "left" | "right" | "center" | "random" | "none";

export type MasonryHoverEffect = "zoom" | "lift" | "tilt" | "none";

export type MasonryCaptionMode = "hover" | "always" | "below" | "none";

export interface MasonryItem {
  id: string | number;
  img: string;
  width?: number;
  height?: number;
  title?: string;
  description?: string;
  alt?: string;
  url?: string;
  span?: number;
}

export interface MasonryProps {
  items?: MasonryItem[];
  columns?: "auto" | number;
  columnWidth?: number;
  gap?: number;
  radius?: number;
  animateFrom?: MasonryAnimateFrom;
  stagger?: number;
  duration?: number;
  bounce?: number;
  blurToFocus?: boolean;
  revealOnScroll?: boolean;
  hoverEffect?: MasonryHoverEffect;
  focusOnHover?: boolean;
  captions?: MasonryCaptionMode;
  parallax?: number;
  lightbox?: boolean;
  draggable?: boolean;
  onItemClick?: (
    item: MasonryItem,
    index: number,
    event: MouseEvent<HTMLElement>,
  ) => void;
  onReorder?: (items: MasonryItem[]) => void;
  className?: string;
  style?: CSSProperties;
}

export interface MasonryTile {
  item: MasonryItem;
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MasonryLayout {
  tiles: MasonryTile[];
  height: number;
}

export interface MasonrySpring {
  x: number;
  y: number;
  s: number;
  vx: number;
  vy: number;
  vs: number;
  tx: number;
  ty: number;
  w: number;
  h: number;
  shown: boolean;
  dragging: boolean;
  blur: boolean;
  reveal: number;
  start: number;
}

export interface MasonryGhost {
  id: string;
  item: MasonryItem;
  x: number;
  y: number;
  s: number;
  w: number;
  h: number;
}

export interface MasonryPreviousEntry {
  item: MasonryItem;
  w: number;
  h: number;
}

export interface MasonrySettings {
  gap: number;
  animateFrom: MasonryAnimateFrom;
  stagger: number;
  duration: number;
  bounce: number;
  blurToFocus: boolean;
  revealOnScroll: boolean;
  hoverEffect: MasonryHoverEffect;
  focusOnHover: boolean;
  parallax: number;
  lightbox: boolean;
  draggable: boolean;
  onItemClick?: MasonryProps["onItemClick"];
  onReorder?: MasonryProps["onReorder"];
}

export interface MasonryParams {
  width: number;
  columns: "auto" | number;
  columnWidth: number;
  gap: number;
  measured: Record<string, number>;
}

export interface DragState {
  id: string;
  pointerId: number;
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
  active: boolean;
  moved: boolean;
}

export interface EngineState {
  raf: number;
  last: number;
  flush: number;
}

export interface MasonryStyleProperties extends CSSProperties {
  "--masonry-radius"?: string;
  "--masonry-gap"?: string;
}

export interface LightboxFrame {
  left: number;
  top: number;
  width: number;
  height: number;
  room: number;
}
