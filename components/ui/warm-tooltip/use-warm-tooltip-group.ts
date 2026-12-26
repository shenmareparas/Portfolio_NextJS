import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  animate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type {
  WarmTooltipContextValue,
  WarmTooltipMode,
  WarmTooltipPayload,
  WarmTooltipSide,
} from "./types";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const LEAN_SPRING = { stiffness: 320, damping: 22, mass: 0.62 } as const;
const SIGN: Record<WarmTooltipSide, number> = {
  top: 1,
  bottom: -1,
  left: -1,
  right: 1,
};
const MARGIN = 8;
const SWAP = 0.14;
const RISE = 4;
const GRACE = 80;
const EMPTY_SUBSCRIBE = () => () => {};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
const now = () =>
  typeof performance !== "undefined" ? performance.now() : Date.now();
const isHorizontal = (side: WarmTooltipSide) =>
  side === "top" || side === "bottom";

const anchorOf = (
  rect: DOMRect,
  side: WarmTooltipSide,
  gap: number,
): [number, number] => {
  if (side === "top") return [rect.left + rect.width / 2, rect.top - gap];
  if (side === "bottom") {
    return [rect.left + rect.width / 2, rect.bottom + gap];
  }
  if (side === "left") return [rect.left - gap, rect.top + rect.height / 2];
  return [rect.right + gap, rect.top + rect.height / 2];
};

const layoutOf = (
  x: number,
  y: number,
  width: number,
  height: number,
  side: WarmTooltipSide,
) => {
  const vw = typeof window !== "undefined" ? window.innerWidth : 0;
  const vh = typeof window !== "undefined" ? window.innerHeight : 0;
  if (isHorizontal(side)) {
    const X = clamp(
      x - width / 2,
      MARGIN,
      Math.max(MARGIN, vw - MARGIN - width),
    );
    return { X, Y: side === "top" ? y - height : y };
  }
  const Y = clamp(
    y - height / 2,
    MARGIN,
    Math.max(MARGIN, vh - MARGIN - height),
  );
  return { X: side === "left" ? x - width : x, Y };
};

interface GroupState {
  state: "closed" | "open" | "closing";
  current: WarmTooltipPayload | null;
  mode: WarmTooltipMode;
  instant: boolean;
  lastAnchor: [number, number] | null;
  warmUntil: number;
  warm: boolean;
  closeTimer: ReturnType<typeof setTimeout> | undefined;
  leaveTimer: ReturnType<typeof setTimeout> | undefined;
  warmTimer: ReturnType<typeof setTimeout> | undefined;
}

export function useWarmTooltipGroup({
  delay,
  warmWindow,
  travel,
  lean,
  onWarmChange,
}: {
  delay: number;
  warmWindow: number;
  travel: number;
  lean: number;
  onWarmChange?: (warm: boolean) => void;
}) {
  const reduce = Boolean(useReducedMotion());
  const id = useId();
  const mounted = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const [current, setCurrent] = useState<WarmTooltipPayload | null>(null);
  const [state, setState] = useState<"closed" | "open" | "closing">("closed");
  const [swap, setSwap] = useState({ dir: 0, across: false });
  const st = useRef<GroupState>({
    state: "closed",
    current: null,
    mode: "cold",
    instant: false,
    lastAnchor: null,
    warmUntil: -Infinity,
    warm: false,
    closeTimer: undefined,
    leaveTimer: undefined,
    warmTimer: undefined,
  });
  const textRef = useRef<HTMLSpanElement | null>(null);
  const apiRef = useRef<{
    show: (payload: WarmTooltipPayload, mode: WarmTooltipMode) => void;
    hide: (tooltipId: string, instant: boolean) => void;
  }>({ show: () => {}, hide: () => {} });

  const ax = useMotionValue(0);
  const ay = useMotionValue(0);
  const w = useMotionValue(0);
  const h = useMotionValue(0);
  const presence = useMotionValue(0);
  const destination = useMotionValue(0);
  const tilt = useTransform([ax, ay, destination], (values: number[]) => {
    const [x = 0, y = 0, target = 0] = values;
    const c = st.current.current;
    if (!c || !lean || reduce) return 0;
    const position = isHorizontal(c.side) ? x : y;
    return Math.tanh((position - target) / 46);
  });
  const leanUnit = useSpring(tilt, LEAN_SPRING);
  const leanDeg = reduce ? 0 : lean;

  const place = useTransform([ax, ay, w, h], (values: number[]) => {
    const [x = 0, y = 0, width = 0, height = 0] = values;
    const side = st.current.current?.side ?? "top";
    const { X, Y } = layoutOf(x, y, width, height, side);
    return `translate(${X}px, ${Y}px)`;
  });
  const arrowAt = useTransform([ax, ay, w, h], (values: number[]) => {
    const [x = 0, y = 0, width = 0, height = 0] = values;
    const side = st.current.current?.side ?? "top";
    const { X, Y } = layoutOf(x, y, width, height, side);
    return isHorizontal(side)
      ? clamp(x - X, 10, width - 10)
      : clamp(y - Y, 10, height - 10);
  });
  const pop = useTransform([presence, leanUnit], (values: number[]) => {
    const [p = 0, l = 0] = values;
    const c = st.current.current;
    const side = c?.side ?? "top";
    if (reduce || !c) return "none";
    const scale = c.popScale + (1 - c.popScale) * p;
    const rise = (1 - p) * RISE * SIGN[side] * (side === "left" ? -1 : 1);
    const rotate = l * leanDeg * SIGN[side];
    const tx = isHorizontal(side) ? 0 : rise;
    const ty = isHorizontal(side) ? rise : 0;
    return `translate(${tx}px, ${ty}px) scale(${scale}) rotate(${rotate}deg)`;
  });
  const blur = useTransform(presence, (p: number) => {
    const c = st.current.current;
    return reduce || !c ? "none" : `blur(${c.popBlur * (1 - p)}px)`;
  });

  const isWarm = useCallback(
    () => st.current.state !== "closed" || now() < st.current.warmUntil,
    [],
  );

  const notify = useCallback(() => {
    const next = st.current.state !== "closed" || now() < st.current.warmUntil;
    if (next === st.current.warm) return;
    st.current.warm = next;
    onWarmChange?.(next);
  }, [onWarmChange]);

  const finishClose = useCallback(() => {
    st.current.state = "closed";
    st.current.current = null;
    st.current.lastAnchor = null;
    setState("closed");
    setCurrent(null);
    notify();
  }, [notify]);

  const beginClose = useCallback(
    (instant: boolean) => {
      const c = st.current.current;
      if (!c || st.current.state !== "open") return;
      st.current.state = "closing";
      setState("closing");
      st.current.warmUntil = now() + c.warmWindow;
      clearTimeout(st.current.warmTimer);
      st.current.warmTimer = setTimeout(notify, c.warmWindow + 1);
      if (instant) {
        presence.jump(0);
        finishClose();
        return;
      }
      const closeMs = Math.round(c.popDuration * 0.8);
      animate(presence, 0, { duration: closeMs / 1000, ease: EASE_OUT });
      st.current.closeTimer = setTimeout(finishClose, closeMs);
    },
    [finishClose, notify, presence],
  );

  useEffect(() => {
    apiRef.current.show = (payload, mode) => {
      clearTimeout(st.current.closeTimer);
      clearTimeout(st.current.leaveTimer);
      const prev = st.current.current;
      const fresh = st.current.state === "closed";
      let nextSwap = { dir: 0, across: !isHorizontal(payload.side) };
      const [nx, ny] = anchorOf(
        payload.trigger.getBoundingClientRect(),
        payload.side,
        payload.gap,
      );
      if (
        prev &&
        prev.id !== payload.id &&
        mode !== "instant" &&
        !reduce &&
        travel > 0
      ) {
        const [px, py] =
          st.current.lastAnchor ??
          anchorOf(prev.trigger.getBoundingClientRect(), prev.side, prev.gap);
        const across = !isHorizontal(payload.side);
        nextSwap = { dir: Math.sign(across ? ny - py : nx - px) || 1, across };
      }
      st.current.lastAnchor = [nx, ny];
      st.current.mode = fresh ? mode : mode === "instant" ? "instant" : "move";
      st.current.instant = mode === "instant";
      st.current.current = payload;
      st.current.state = "open";
      setSwap(nextSwap);
      setCurrent(payload);
      setState("open");
      notify();
    };

    apiRef.current.hide = (tooltipId, instant) => {
      const c = st.current.current;
      if (!c || c.id !== tooltipId || st.current.state !== "open") return;
      clearTimeout(st.current.leaveTimer);
      if (instant || reduce || st.current.instant) {
        beginClose(true);
        return;
      }
      st.current.leaveTimer = setTimeout(() => beginClose(false), GRACE);
    };
  }, [beginClose, notify, reduce, travel]);

  const group = useMemo<WarmTooltipContextValue>(
    () => ({
      id,
      delay,
      warmWindow,
      activeId: current?.id ?? null,
      isWarm,
      show: (payload, mode) => apiRef.current.show(payload, mode),
      hide: (tooltipId, instant) => apiRef.current.hide(tooltipId, instant),
      reset: () => {
        if (st.current.current)
          apiRef.current.hide(st.current.current.id, true);
        st.current.warmUntil = -Infinity;
        clearTimeout(st.current.warmTimer);
        notify();
      },
    }),
    [id, delay, warmWindow, current, isWarm, notify],
  );

  useLayoutEffect(() => {
    const c = st.current.current;
    const text = textRef.current;
    if (!c || !text || state !== "open") return;
    const [tx, ty] = anchorOf(c.trigger.getBoundingClientRect(), c.side, c.gap);
    const tw = text.offsetWidth + c.px * 2;
    const th = text.offsetHeight + c.py * 2;
    const mode = st.current.mode;
    destination.set(isHorizontal(c.side) ? tx : ty);
    if (mode === "move" && !reduce && travel > 0) {
      const frequency = 6000 / travel;
      const spring = {
        type: "spring" as const,
        stiffness: frequency ** 2,
        damping: 1.76 * frequency,
      };
      animate(ax, tx, spring);
      animate(ay, ty, spring);
      animate(w, tw, spring);
      animate(h, th, spring);
      animate(presence, 1, { duration: 0.12, ease: EASE_OUT });
      return;
    }
    leanUnit.jump(0);
    ax.jump(tx);
    ay.jump(ty);
    w.jump(tw);
    h.jump(th);
    if (mode === "cold" && !reduce) {
      presence.jump(0);
      animate(presence, 1, { duration: c.popDuration / 1000, ease: EASE_OUT });
    } else {
      presence.jump(1);
    }
  }, [
    current,
    state,
    ax,
    ay,
    w,
    h,
    destination,
    leanUnit,
    presence,
    reduce,
    travel,
  ]);

  useEffect(() => {
    if (state === "closed") return undefined;
    let rafId = 0;
    const follow = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const c = st.current.current;
        if (!c) return;
        const [tx, ty] = anchorOf(
          c.trigger.getBoundingClientRect(),
          c.side,
          c.gap,
        );
        destination.jump(isHorizontal(c.side) ? tx : ty);
        leanUnit.jump(0);
        ax.jump(tx);
        ay.jump(ty);
      });
    };
    const onHidden = () => {
      if (document.visibilityState === "hidden" && st.current.current) {
        apiRef.current.hide(st.current.current.id, true);
      }
    };
    window.addEventListener("scroll", follow, { capture: true, passive: true });
    window.addEventListener("resize", follow);
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", follow, { capture: true });
      window.removeEventListener("resize", follow);
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, [state, ax, ay, destination, leanUnit]);

  useEffect(() => {
    const stateObj = st.current;
    return () => {
      clearTimeout(stateObj.closeTimer);
      clearTimeout(stateObj.leaveTimer);
      clearTimeout(stateObj.warmTimer);
    };
  }, []);

  const setTextRef = useCallback((el: HTMLSpanElement | null) => {
    if (el) textRef.current = el;
  }, []);

  return {
    id,
    mounted,
    current,
    state,
    swap,
    swapDuration: reduce || !travel ? 0 : SWAP,
    side: current?.side ?? "top",
    group,
    place,
    w,
    h,
    pop,
    presence,
    blur,
    arrowAt,
    setTextRef,
  };
}
