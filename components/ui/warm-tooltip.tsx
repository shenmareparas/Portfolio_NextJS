"use client";

import {
  cloneElement,
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import "./warm-tooltip.css";
import { WarmTooltipPortal } from "./warm-tooltip/tooltip-portal";
import { useWarmTooltipGroup } from "./warm-tooltip/use-warm-tooltip-group";
import type {
  WarmTooltipContextValue,
  WarmTooltipGroupHandle,
  WarmTooltipGroupProps,
  WarmTooltipPayload,
  WarmTooltipProps,
  WarmTooltipSide,
  WarmTooltipSize,
  WarmTooltipStyle,
} from "./warm-tooltip/types";

export type {
  WarmTooltipGroupHandle,
  WarmTooltipGroupProps,
  WarmTooltipProps,
  WarmTooltipSide,
  WarmTooltipSize,
} from "./warm-tooltip/types";

const HOLD_SLOP = 10;
const SIZES: Record<WarmTooltipSize, { font: number; px: number; py: number }> =
  {
    sm: { font: 12, px: 9, py: 6 },
    md: { font: 13, px: 11, py: 7 },
    lg: { font: 14, px: 13, py: 8 },
  };

const GroupContext = createContext<WarmTooltipContextValue | null>(null);

export const WarmTooltipGroup = forwardRef<
  WarmTooltipGroupHandle,
  WarmTooltipGroupProps
>(function WarmTooltipGroup(
  {
    delay = 400,
    warmWindow = 300,
    travel = 320,
    lean = 8,
    onWarmChange,
    children,
  },
  ref,
) {
  const {
    id,
    mounted,
    current,
    state,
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
  } = useWarmTooltipGroup({ delay, warmWindow, travel, lean, onWarmChange });

  useImperativeHandle(ref, () => ({ reset: group.reset }), [group]);

  const showPortal = state !== "closed" && current !== null && mounted;

  return (
    <GroupContext.Provider value={group}>
      {children}
      {showPortal && (
        <WarmTooltipPortal
          id={id}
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
    </GroupContext.Provider>
  );
});

interface TriggerProps extends WarmTooltipProps {
  side: WarmTooltipSide;
  surfaceColor: string;
  inkColor: string;
  size: WarmTooltipSize;
  radius: number;
  gap: number;
  arrow: boolean;
  popDuration: number;
  popScale: number;
  popBlur: number;
  showFuse: boolean;
  longPress: number;
  disabled: boolean;
  className: string;
}

function Trigger({
  content,
  shortcut,
  children,
  side,
  delay,
  warmWindow,
  surfaceColor,
  inkColor,
  size,
  radius,
  gap,
  arrow,
  popDuration,
  popScale,
  popBlur,
  showFuse,
  longPress,
  disabled,
  className,
}: TriggerProps) {
  const group = useContext(GroupContext);
  const id = useId();
  const triggerRef = useRef<HTMLSpanElement>(null);
  const [fuse, setFuse] = useState<"idle" | "arming">("idle");
  const [pressing, setPressing] = useState(false);
  const t = useRef<{
    open: ReturnType<typeof setTimeout> | undefined;
    press: ReturnType<typeof setTimeout> | undefined;
    press0: { x: number; y: number; id: number } | null;
    suppressClick: boolean;
  }>({ open: undefined, press: undefined, press0: null, suppressClick: false });

  const preset = SIZES[size] ?? SIZES.md;
  const coldDelay = delay ?? group?.delay ?? 400;
  const active = group?.activeId === id;

  const buildPayload = useCallback((): WarmTooltipPayload | null => {
    if (!triggerRef.current) return null;
    return {
      id,
      trigger: triggerRef.current,
      content,
      shortcut,
      side,
      gap,
      arrow,
      surfaceColor,
      inkColor,
      radius,
      font: preset.font,
      px: preset.px,
      py: preset.py,
      popDuration,
      popScale,
      popBlur,
      warmWindow: warmWindow ?? group?.warmWindow ?? 300,
    };
  }, [
    id,
    content,
    shortcut,
    side,
    gap,
    arrow,
    surfaceColor,
    inkColor,
    radius,
    preset.font,
    preset.px,
    preset.py,
    popDuration,
    popScale,
    popBlur,
    warmWindow,
    group?.warmWindow,
  ]);

  const hide = useCallback(
    (instant: boolean) => {
      clearTimeout(t.current.open);
      setFuse("idle");
      group?.hide(id, instant);
    },
    [group, id],
  );

  const arm = useCallback(() => {
    const payload = buildPayload();
    if (!payload || !group) return;
    if (group.isWarm()) {
      group.show(payload, "warm");
      return;
    }
    setFuse("arming");
    t.current.open = setTimeout(() => {
      setFuse("idle");
      const fresh = buildPayload();
      if (fresh) group.show(fresh, "cold");
    }, coldDelay);
  }, [buildPayload, coldDelay, group]);

  const cancelPress = useCallback(() => {
    clearTimeout(t.current.press);
    if (!t.current.press0) return;
    t.current.press0 = null;
    setPressing(false);
    setFuse("idle");
  }, []);

  const hideRef = useRef(hide);
  const cancelPressRef = useRef(cancelPress);

  useEffect(() => {
    hideRef.current = hide;
    cancelPressRef.current = cancelPress;
  }, [hide, cancelPress]);

  useEffect(() => {
    if (!disabled) return undefined;
    const timerId = setTimeout(() => {
      cancelPressRef.current();
      hideRef.current(true);
    }, 0);
    return () => clearTimeout(timerId);
  }, [disabled]);

  useEffect(() => {
    if (!active) return undefined;
    const onOutside = (e: Event) => {
      if (
        triggerRef.current &&
        e.target instanceof Node &&
        !triggerRef.current.contains(e.target)
      ) {
        hideRef.current(false);
      }
    };
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") hideRef.current(true);
    };
    document.addEventListener("keydown", onEscape);
    document.addEventListener("pointerdown", onOutside, true);
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.removeEventListener("pointerdown", onOutside, true);
    };
  }, [active]);

  useEffect(() => {
    const timers = t.current;
    return () => {
      clearTimeout(timers.open);
      clearTimeout(timers.press);
    };
  }, []);

  const handlers = disabled
    ? {}
    : {
        onPointerEnter: (e: PointerEvent<HTMLSpanElement>) => {
          if (e.pointerType !== "touch" && e.buttons === 0) arm();
        },
        onPointerLeave: (e: PointerEvent<HTMLSpanElement>) => {
          if (e.pointerType !== "touch") hide(false);
        },
        onPointerDown: (e: PointerEvent<HTMLSpanElement>) => {
          if (e.pointerType === "mouse") {
            hide(false);
            return;
          }
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {}
          t.current.press0 = { x: e.clientX, y: e.clientY, id: e.pointerId };
          setPressing(true);
          setFuse("arming");
          t.current.press = setTimeout(() => {
            t.current.suppressClick = true;
            t.current.press0 = null;
            setPressing(false);
            setFuse("idle");
            const payload = buildPayload();
            if (payload && group) group.show(payload, "cold");
          }, longPress);
        },
        onPointerMove: (e: PointerEvent<HTMLSpanElement>) => {
          const p = t.current.press0;
          if (
            p &&
            p.id === e.pointerId &&
            Math.hypot(e.clientX - p.x, e.clientY - p.y) > HOLD_SLOP
          ) {
            cancelPress();
          }
        },
        onPointerUp: cancelPress,
        onPointerCancel: cancelPress,
        onContextMenu: (e: MouseEvent<HTMLSpanElement>) => {
          if (t.current.press0) e.preventDefault();
        },
        onClickCapture: (e: MouseEvent<HTMLSpanElement>) => {
          if (!t.current.suppressClick) return;
          t.current.suppressClick = false;
          e.preventDefault();
          e.stopPropagation();
        },
        onFocus: (e: FocusEvent<HTMLSpanElement>) => {
          if (e.target.matches?.(":focus-visible")) {
            clearTimeout(t.current.open);
            setFuse("idle");
            const payload = buildPayload();
            if (payload && group) group.show(payload, "instant");
          }
        },
        onBlur: () => hide(true),
        onKeyDown: (e: KeyboardEvent<HTMLSpanElement>) => {
          if (e.key === "Escape") hide(true);
        },
      };

  const described = children.props["aria-describedby"];
  const triggerStyle: WarmTooltipStyle = {
    "--wt-ink": inkColor,
    "--wt-fuse-ms": `${pressing ? longPress : coldDelay}ms`,
  };

  return (
    <span
      ref={triggerRef}
      className={["warm-tooltip__trigger", className].filter(Boolean).join(" ")}
      data-pressing={pressing ? "" : undefined}
      style={triggerStyle}
      {...handlers}
    >
      {cloneElement(children, {
        "aria-describedby":
          active && group
            ? [described, group.id].filter(Boolean).join(" ")
            : described,
      })}
      {showFuse ? (
        <span
          className="warm-tooltip__fuse"
          data-side={side}
          data-fuse={fuse}
          aria-hidden="true"
        />
      ) : null}
    </span>
  );
}

export function WarmTooltip({
  content,
  shortcut,
  children,
  side = "top",
  delay,
  warmWindow,
  surfaceColor = "var(--popover)",
  inkColor = "var(--popover-foreground)",
  size = "md",
  radius = 10,
  gap = 8,
  arrow = true,
  popDuration = 160,
  popScale = 0.94,
  popBlur = 4,
  showFuse = false,
  longPress = 500,
  disabled = false,
  className = "",
}: WarmTooltipProps) {
  const context = useContext(GroupContext);
  const triggerProps: TriggerProps = {
    content,
    shortcut,
    children,
    side,
    delay,
    warmWindow,
    surfaceColor,
    inkColor,
    size,
    radius,
    gap,
    arrow,
    popDuration,
    popScale,
    popBlur,
    showFuse,
    longPress,
    disabled,
    className,
  };
  if (context) return <Trigger {...triggerProps} />;
  return (
    <WarmTooltipGroup delay={delay} warmWindow={warmWindow}>
      <Trigger {...triggerProps} />
    </WarmTooltipGroup>
  );
}

export default WarmTooltip;
