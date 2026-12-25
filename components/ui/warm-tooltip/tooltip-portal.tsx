"use client";

import { createPortal } from "react-dom";
import {
  AnimatePresence,
  m,
  type MotionStyle,
  type MotionValue,
} from "framer-motion";
import type { WarmTooltipPayload, WarmTooltipSide } from "./types";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const SWAP_SHIFT = 10;
const ORIGIN: Record<WarmTooltipSide, string> = {
  top: "center bottom",
  bottom: "center top",
  left: "right center",
  right: "left center",
};

const LAYER = {
  enter: ({ dir, across }: { dir: number; across: boolean }) => ({
    opacity: dir === 0 ? 1 : 0,
    x: across ? 0 : SWAP_SHIFT * dir,
    y: across ? SWAP_SHIFT * dir : 0,
    filter: dir === 0 ? "blur(0px)" : "blur(3px)",
  }),
  show: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  exit: ({ dir, across }: { dir: number; across: boolean }) => ({
    opacity: 0,
    x: across ? 0 : -SWAP_SHIFT * dir,
    y: across ? -SWAP_SHIFT * dir : 0,
    filter: "blur(3px)",
  }),
};

interface WarmTooltipPortalProps {
  id: string;
  current: WarmTooltipPayload;
  side: WarmTooltipSide;
  swap: { dir: number; across: boolean };
  swapDuration: number;
  place: MotionValue<string>;
  w: MotionValue<number>;
  h: MotionValue<number>;
  pop: MotionValue<string>;
  presence: MotionValue<number>;
  blur: MotionValue<string>;
  arrowAt: MotionValue<number>;
  onTextRef: (el: HTMLSpanElement | null) => void;
}

export function WarmTooltipPortal({
  id,
  current,
  side,
  swap,
  swapDuration,
  place,
  w,
  h,
  pop,
  presence,
  blur,
  arrowAt,
  onTextRef,
}: WarmTooltipPortalProps) {
  const isHorizontal = side === "top" || side === "bottom";
  const arrowStyle = isHorizontal ? { left: arrowAt } : { top: arrowAt };

  if (typeof document === "undefined") return null;

  return createPortal(
    <m.span
      id={id}
      role="tooltip"
      className="warm-tooltip"
      data-side={side}
      style={
        {
          transform: place,
          width: w,
          height: h,
          "--wt-surface": current.surfaceColor,
          "--wt-ink": current.inkColor,
          "--wt-radius": `${current.radius}px`,
          "--wt-font": `${current.font}px`,
          "--wt-origin": ORIGIN[side],
        } as MotionStyle
      }
    >
      <m.span
        className="warm-tooltip__box"
        style={{ transform: pop, opacity: presence, filter: blur }}
      >
        <AnimatePresence initial={false} custom={swap}>
          <m.span
            key={current.id}
            className="warm-tooltip__layer"
            custom={swap}
            variants={LAYER}
            initial="enter"
            animate="show"
            exit="exit"
            transition={{ duration: swapDuration, ease: EASE_OUT }}
          >
            <span ref={onTextRef} className="warm-tooltip__text">
              {current.content}
              {current.shortcut ? (
                <kbd className="warm-tooltip__kbd">{current.shortcut}</kbd>
              ) : null}
            </span>
          </m.span>
        </AnimatePresence>
        {current.arrow ? (
          <m.span
            className="warm-tooltip__arrow"
            data-side={side}
            style={arrowStyle}
            aria-hidden="true"
          />
        ) : null}
      </m.span>
    </m.span>,
    document.body,
  );
}
