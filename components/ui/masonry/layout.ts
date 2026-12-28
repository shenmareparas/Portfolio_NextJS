import { useEffect, useLayoutEffect } from "react";
import type {
  LightboxFrame,
  MasonryAnimateFrom,
  MasonryCaptionMode,
  MasonryHoverEffect,
  MasonryItem,
  MasonryLayout,
} from "./types";

export const DIRECTIONS = ["bottom", "top", "left", "right"] as const;
export const ANIMATE_FROM: readonly MasonryAnimateFrom[] = [
  "bottom",
  "top",
  "left",
  "right",
  "center",
  "random",
  "none",
];
export const HOVER_EFFECTS: readonly MasonryHoverEffect[] = [
  "zoom",
  "lift",
  "tilt",
  "none",
];
export const CAPTION_MODES: readonly MasonryCaptionMode[] = [
  "hover",
  "always",
  "below",
  "none",
];
export const LIGHTBOX_EASE = "cubic-bezier(0.2, 0.9, 0.2, 1)";

export const EMPTY_SUBSCRIBE = () => () => {};

export const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export const keyOf = (item: MasonryItem): string => String(item.id);

export const aspectOf = (
  item: MasonryItem,
  measured: Record<string, number>,
): number => {
  const width = item.width ?? 0;
  const height = item.height ?? 0;
  if (width > 0 && height > 0) return height / width;
  const cached = measured[keyOf(item)];
  if (cached) return cached;
  if (height > 0) return height / 600;
  return 1;
};

export const needsMeasure = (item: MasonryItem): boolean =>
  !((item.height ?? 0) > 0);

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);

interface GridMetrics {
  count: number;
  size: number;
}

export const gridOf = (
  width: number,
  columns: "auto" | number,
  columnWidth: number,
  gap: number,
): GridMetrics => {
  const fixed = Number(columns);
  const count =
    columns !== "auto" && fixed > 0
      ? Math.max(1, Math.round(fixed))
      : Math.max(
          1,
          Math.floor((width + gap) / (Math.max(40, columnWidth) + gap)),
        );
  return { count, size: Math.max(1, (width - gap * (count - 1)) / count) };
};

export const place = (
  heights: number[],
  item: MasonryItem,
  grid: GridMetrics,
  gap: number,
  measured: Record<string, number>,
  commit: boolean,
): { x: number; y: number; w: number; h: number } => {
  const { count, size } = grid;
  const span = Math.min(count, Math.max(1, Math.round(item.span || 1)));
  let column = 0;
  let top = Infinity;
  for (let start = 0; start <= count - span; start++) {
    let y = 0;
    for (let k = start; k < start + span; k++) y = Math.max(y, heights[k]);
    if (y < top - 0.5) {
      top = y;
      column = start;
    }
  }
  const w = size * span + gap * (span - 1);
  const h = Math.max(1, w * aspectOf(item, measured));
  if (commit) {
    for (let k = column; k < column + span; k++) heights[k] = top + h + gap;
  }
  return { x: Math.round(column * (size + gap)), y: Math.round(top), w, h };
};

export const scrollerOf = (element: HTMLElement | null): HTMLElement | null => {
  let node = element?.parentElement ?? null;
  while (node && node !== document.body && node !== document.documentElement) {
    const overflow = getComputedStyle(node).overflowY;
    if (
      (overflow === "auto" ||
        overflow === "scroll" ||
        overflow === "overlay") &&
      node.scrollHeight > node.clientHeight
    ) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
};

export const layoutOf = (
  list: MasonryItem[],
  width: number,
  columns: "auto" | number,
  columnWidth: number,
  gap: number,
  measured: Record<string, number>,
): MasonryLayout => {
  const grid = gridOf(width, columns, columnWidth, gap);
  const heights = new Array<number>(grid.count).fill(0);
  const tiles = list.map((item) => ({
    item,
    id: keyOf(item),
    ...place(heights, item, grid, gap, measured, true),
  }));
  return { tiles, height: Math.max(0, Math.max(...heights) - gap) };
};

export const slotsFor = (
  others: MasonryItem[],
  dragged: MasonryItem,
  width: number,
  columns: "auto" | number,
  columnWidth: number,
  gap: number,
  measured: Record<string, number>,
): Array<{ x: number; y: number }> => {
  const grid = gridOf(width, columns, columnWidth, gap);
  const heights = new Array<number>(grid.count).fill(0);
  const slots: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= others.length; i++) {
    const slot = place(heights, dragged, grid, gap, measured, false);
    slots.push({ x: slot.x + slot.w / 2, y: slot.y + slot.h / 2 });
    if (i < others.length) place(heights, others[i], grid, gap, measured, true);
  }
  return slots;
};

export const frameFor = (
  item: MasonryItem,
  measured: Record<string, number>,
): LightboxFrame => {
  const aspect = aspectOf(item, measured);
  const pad = window.innerWidth < 640 ? 16 : 72;
  const room = item.title || item.description || item.url ? 64 : 0;
  const maxW = Math.max(40, window.innerWidth - pad * 2);
  const maxH = Math.max(40, window.innerHeight - pad * 2 - room);
  let w = maxW;
  let h = w * aspect;
  if (h > maxH) {
    h = maxH;
    w = h / aspect;
  }
  const left = (window.innerWidth - w) / 2;
  const top = (window.innerHeight - room - h) / 2;
  return { left, top, width: w, height: h, room };
};

export function animateLightboxOpen(
  box: HTMLDialogElement,
  nodesMap: Map<string, HTMLElement>,
  openId: string,
  radius: number,
  isStep: boolean,
) {
  const image = box.querySelector<HTMLImageElement>("[data-box-image]");
  if (!image) return;

  if (isStep) {
    image.animate(
      [
        { opacity: 0, transform: "scale(0.97)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: prefersReducedMotion() ? 1 : 320, easing: LIGHTBOX_EASE },
    );
    return;
  }

  const rect = nodesMap
    .get(openId)
    ?.querySelector<HTMLElement>("[data-media]")
    ?.getBoundingClientRect();
  if (!rect || prefersReducedMotion()) return;

  const target = image.getBoundingClientRect();
  const scale = rect.width / Math.max(target.width, 1);
  image.animate(
    [
      {
        transform: `translate(${rect.left - target.left}px, ${rect.top - target.top}px) scale(${scale})`,
        borderRadius: `${radius / Math.max(scale, 0.01)}px`,
      },
      { transform: "none", borderRadius: "6px" },
    ],
    { duration: 520, easing: LIGHTBOX_EASE },
  );
  box
    .querySelector<HTMLElement>("[data-box-backdrop]")
    ?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 360,
      easing: "ease",
    });
  box
    .querySelectorAll<HTMLElement>("[data-box-fade]")
    .forEach((fade) =>
      fade.animate(
        [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }],
        { duration: 560, easing: "ease" },
      ),
    );
}

export function animateLightboxClose(
  box: HTMLDialogElement | null,
  nodesMap: Map<string, HTMLElement>,
  openId: string,
  radius: number,
  onDone: () => void,
) {
  const image = box?.querySelector<HTMLImageElement>("[data-box-image]");
  const backdrop = box?.querySelector<HTMLElement>("[data-box-backdrop]");
  const rect = nodesMap
    .get(openId)
    ?.querySelector<HTMLElement>("[data-media]")
    ?.getBoundingClientRect();
  if (!image || !rect || prefersReducedMotion()) {
    onDone();
    return;
  }
  const current = image.getBoundingClientRect();
  const scale = rect.width / Math.max(current.width, 1);
  const startTransform = image.style.transform || "none";
  const startOpacity = backdrop?.style.opacity || "1";
  const targetLeft = image.style.left
    ? Number.parseFloat(image.style.left)
    : current.left;
  const targetTop = image.style.top
    ? Number.parseFloat(image.style.top)
    : current.top;
  const targetWidth = image.style.width
    ? Number.parseFloat(image.style.width)
    : current.width;
  const targetScale = rect.width / Math.max(targetWidth, 1);
  const hasInlineTransform = Boolean(image.style.transform);
  image.getAnimations().forEach((animation) => animation.cancel());
  const animation = image.animate(
    [
      { transform: startTransform, borderRadius: "6px" },
      {
        transform: hasInlineTransform
          ? `translate(${rect.left - targetLeft}px, ${rect.top - targetTop}px) scale(${targetScale})`
          : `translate(${rect.left - current.left}px, ${rect.top - current.top}px) scale(${scale})`,
        borderRadius: `${radius / Math.max(hasInlineTransform ? targetScale : scale, 0.01)}px`,
      },
    ],
    { duration: 380, easing: LIGHTBOX_EASE, fill: "forwards" },
  );
  backdrop?.animate([{ opacity: startOpacity }, { opacity: 0 }], {
    duration: 300,
    easing: "ease",
    fill: "forwards",
  });
  box?.querySelectorAll<HTMLElement>("[data-box-fade]").forEach((node) =>
    node.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 160,
      fill: "forwards",
    }),
  );
  animation.finished.then(onDone).catch(() => {});
}
