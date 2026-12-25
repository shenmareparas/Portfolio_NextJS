"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  animate,
  m,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { X } from "lucide-react";
import { triggerMobileHaptic } from "@/lib/haptics";
import "./swipe-toast.css";

export type SwipeToastCloseReason =
  "timeout" | "swipe" | "action" | "close" | "escape" | "programmatic";

export type SwipeToastFuse = "bottom" | "top" | "none";

export interface SwipeToastProps {
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  actionLabel?: ReactNode;
  onAction?: () => void;
  open?: boolean;
  onClose?: (reason: SwipeToastCloseReason) => void;
  background?: string;
  color?: string;
  fuseColor?: string;
  width?: number;
  radius?: number;
  slideMs?: number;
  settleBounce?: number;
  swipeDistance?: number;
  duration?: number;
  fuse?: SwipeToastFuse;
  pauseOnHover?: boolean;
  closeButton?: boolean;
  inline?: boolean;
  dismissible?: boolean;
  className?: string;
}

interface SwipeToastStyle extends CSSProperties {
  "--st-bg"?: string;
  "--st-ink"?: string;
  "--st-fuse"?: string;
  "--st-w"?: string;
  "--st-radius"?: string;
  "--st-slide"?: string;
  "--st-gap"?: string;
}

interface DragState {
  id: number;
  startY: number;
  grab: number | null;
  moved: boolean;
  hist: Array<[number, number]>;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const FLICK = 0.11;
const DEAD_ZONE = 3;
const RESIST_PX = 24;
const COLLAPSE_MS = 200;
const EXIT = 0.7;
const BURN: Keyframe[] = [
  { transform: "scaleX(1)" },
  { transform: "scaleX(0)" },
];

const rubberband = (over: number, dim: number, c = 0.55): number =>
  (over * dim * c) / (dim + c * Math.abs(over));

const velocityOf = (hist: Array<[number, number]>): number => {
  if (hist.length < 2) return 0;
  const [t0, y0] = hist[0];
  const [t1, y1] = hist[hist.length - 1];
  return performance.now() - t1 > 100 ? 0 : (y1 - y0) / Math.max(1, t1 - t0);
};

interface UseSwipeToastControllerArgs {
  open: boolean;
  duration: number;
  pauseOnHover: boolean;
  slideMs: number;
  inline: boolean;
  dismissible: boolean;
  swipeDistance: number;
  settleBounce: number;
  reduce: boolean;
  onClose?: (reason: SwipeToastCloseReason) => void;
  onAction?: () => void;
}

function useSwipeToastController({
  open,
  duration,
  pauseOnHover,
  slideMs,
  inline,
  dismissible,
  swipeDistance,
  settleBounce,
  reduce,
  onClose,
  onAction,
}: UseSwipeToastControllerArgs) {
  const [phase, setPhase] = useState<"open" | "closing" | "gone">("open");
  const [instant, setInstant] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const fuseRef = useRef<HTMLElement>(null);
  const animRef = useRef<Animation | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const flagsRef = useRef({
    hover: false,
    interacting: false,
    focus: false,
    hidden: false,
  });
  const lastInputRef = useRef<"pointer" | "keyboard">("pointer");
  const pendingCloseRef = useRef<SwipeToastCloseReason | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const leavingRef = useRef(false);
  const phaseRef = useRef(phase);
  const latestRef = useRef({ onClose, onAction, slideMs, inline });

  const y = useMotionValue(0);
  const fade = useMotionValue(1);
  const transform = useTransform(y, (v) => `translateY(${v}px)`);

  useEffect(() => {
    phaseRef.current = phase;
    latestRef.current = { onClose, onAction, slideMs, inline };
  }, [phase, onClose, onAction, slideMs, inline]);

  const syncFuse = useCallback(() => {
    const a = animRef.current;
    if (!a) return;
    const f = flagsRef.current;
    if (f.hover || f.interacting || f.focus || f.hidden) a.pause();
    else if (a.playState === "paused") a.play();
  }, []);

  const finish = useCallback((why: SwipeToastCloseReason) => {
    setPhase("gone");
    leavingRef.current = false;
    if (latestRef.current.inline) {
      closeTimerRef.current = setTimeout(
        () => latestRef.current.onClose?.(why),
        COLLAPSE_MS,
      );
    } else {
      latestRef.current.onClose?.(why);
    }
  }, []);

  const close = useCallback(
    (why: SwipeToastCloseReason) => {
      if (phaseRef.current !== "open" || leavingRef.current) return;
      if (dragRef.current) {
        pendingCloseRef.current = why;
        return;
      }
      animRef.current?.pause();
      const now =
        why === "escape" ||
        ((why === "action" || why === "close") &&
          lastInputRef.current === "keyboard");
      setInstant(now);
      setPhase("closing");
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = setTimeout(
        () => finish(why),
        now ? 0 : latestRef.current.slideMs * EXIT + 60,
      );
    },
    [finish],
  );

  const rescue = useCallback(() => {
    clearTimeout(closeTimerRef.current);
    setInstant(false);
    y.set(0);
    fade.set(1);
    setPhase("open");
  }, [fade, y]);

  // Synchronize external `open` prop asynchronously so it avoids cascading effect setters
  useEffect(() => {
    const timerId = setTimeout(() => {
      if (!open) close("programmatic");
      else if (phaseRef.current !== "open") rescue();
    }, 0);
    return () => clearTimeout(timerId);
  }, [open, close, rescue]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (phase !== "open" || duration <= 0 || !fuseRef.current) return undefined;
    animRef.current?.cancel();
    const a = fuseRef.current.animate(BURN, {
      duration,
      easing: "linear",
      fill: "forwards",
    });
    a.onfinish = () => close("timeout");
    animRef.current = a;
    syncFuse();
    return () => {
      a.onfinish = null;
      a.pause();
    };
  }, [phase, duration, close, syncFuse]);

  useEffect(() => {
    if (!pauseOnHover) {
      flagsRef.current.hover = false;
      syncFuse();
    }
  }, [pauseOnHover, syncFuse]);

  useEffect(() => {
    const onVisibility = () => {
      flagsRef.current.hidden = document.hidden;
      syncFuse();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      clearTimeout(closeTimerRef.current);
      animRef.current?.cancel();
    };
  }, [syncFuse]);

  const swipeOut = (dy: number, v: number) => {
    triggerMobileHaptic("light");
    animRef.current?.pause();
    leavingRef.current = true;
    pendingCloseRef.current = null;
    if (!reduce && cardRef.current) {
      animate(y, dy + cardRef.current.offsetHeight, {
        type: "spring",
        duration: 0.3,
        bounce: 0,
        velocity: v * 1000,
      });
    }
    animate(fade, 0, { duration: 0.2, ease: EASE_OUT }).then(() =>
      finish("swipe"),
    );
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    lastInputRef.current = "pointer";
    const target = e.target as HTMLElement | null;
    if (
      e.button !== 0 ||
      !dismissible ||
      dragRef.current ||
      leavingRef.current ||
      target?.closest("button")
    ) {
      return;
    }
    if (phaseRef.current === "closing") rescue();
    try {
      cardRef.current?.setPointerCapture(e.pointerId);
    } catch {}
    y.stop();
    dragRef.current = {
      id: e.pointerId,
      startY: e.clientY,
      grab: null,
      moved: false,
      hist: [[performance.now(), y.get()]],
    };
    flagsRef.current.interacting = true;
    syncFuse();
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    if (d.grab === null) {
      if (Math.abs(e.clientY - d.startY) < DEAD_ZONE) return;
      d.grab = e.clientY - y.get();
      if (cardRef.current) cardRef.current.dataset.swiping = "";
    }
    const raw = e.clientY - d.grab;
    const next = raw >= 0 ? raw : rubberband(raw, RESIST_PX);
    y.set(next);
    d.moved = true;
    d.hist.push([performance.now(), next]);
    if (d.hist.length > 4) d.hist.shift();
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    if (cardRef.current) delete cardRef.current.dataset.swiping;
    try {
      cardRef.current?.releasePointerCapture(e.pointerId);
    } catch {}
    flagsRef.current.interacting = false;
    const dy = y.get();
    const v = velocityOf(d.hist);
    if (
      e.type === "pointerup" &&
      dy > 0 &&
      (v > FLICK || (dy >= swipeDistance && v >= 0))
    ) {
      swipeOut(dy, v);
      return;
    }
    if (d.moved) {
      animate(
        y,
        0,
        reduce
          ? { duration: 0.2, ease: EASE_OUT }
          : {
              type: "spring",
              duration: 0.5,
              bounce: settleBounce,
              velocity: v * 1000,
            },
      );
    }
    const queued = pendingCloseRef.current;
    pendingCloseRef.current = null;
    if (queued) close(queued);
    else syncFuse();
  };

  const onPointerEnter = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (pauseOnHover && e.pointerType === "mouse") {
        flagsRef.current.hover = true;
        syncFuse();
      }
    },
    [pauseOnHover, syncFuse],
  );

  const onPointerLeave = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse") {
        flagsRef.current.hover = false;
        syncFuse();
      }
    },
    [syncFuse],
  );

  const onFocus = useCallback(() => {
    flagsRef.current.focus = true;
    syncFuse();
  }, [syncFuse]);

  const onBlur = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        flagsRef.current.focus = false;
        syncFuse();
      }
    },
    [syncFuse],
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        lastInputRef.current = "keyboard";
      }
      if (e.key === "Escape" && dismissible) {
        e.stopPropagation();
        close("escape");
      }
    },
    [close, dismissible],
  );

  const onActionClick = useCallback(() => {
    triggerMobileHaptic("medium");
    latestRef.current.onAction?.();
    close("action");
  }, [close]);

  const onCloseClick = useCallback(() => {
    triggerMobileHaptic("light");
    close("close");
  }, [close]);

  return {
    phase,
    instant,
    mounted,
    cardRef,
    fuseRef,
    transform,
    fade,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerEnter,
    onPointerLeave,
    onFocus,
    onBlur,
    onKeyDown,
    onActionClick,
    onCloseClick,
  };
}

export function SwipeToast({
  title = "Notification",
  description = "",
  icon,
  actionLabel = "",
  onAction,
  open = true,
  onClose,
  background = "var(--popover)",
  color = "var(--popover-foreground)",
  fuseColor = "var(--primary)",
  width = 356,
  radius = 12,
  slideMs = 400,
  settleBounce = 0.2,
  swipeDistance = 40,
  duration = 4000,
  fuse = "bottom",
  pauseOnHover = true,
  closeButton = false,
  inline = false,
  dismissible = true,
  className = "",
}: SwipeToastProps) {
  const reduce = Boolean(useReducedMotion());
  const {
    phase,
    instant,
    mounted,
    cardRef,
    fuseRef,
    transform,
    fade,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerEnter,
    onPointerLeave,
    onFocus,
    onBlur,
    onKeyDown,
    onActionClick,
    onCloseClick,
  } = useSwipeToastController({
    open,
    duration,
    pauseOnHover,
    slideMs,
    inline,
    dismissible,
    swipeDistance,
    settleBounce,
    reduce,
    onClose,
    onAction,
  });

  const rootStyle: SwipeToastStyle = {
    "--st-bg": background,
    "--st-ink": color,
    "--st-fuse": fuseColor,
    "--st-w": `${width}px`,
    "--st-radius": `${radius}px`,
    "--st-slide": `${slideMs}ms`,
    "--st-gap": "10px",
  };

  return (
    <div
      className={["swipe-toast", className].filter(Boolean).join(" ")}
      data-phase={phase}
      data-inline={inline ? "true" : "false"}
      data-fuse={duration > 0 ? fuse : "none"}
      data-dismissible={dismissible ? "true" : "false"}
      data-instant={instant ? "" : undefined}
      data-mounted={mounted ? "true" : "false"}
      style={rootStyle}
    >
      <div className="swipe-toast__gate">
        <div className="swipe-toast__lift">
          <m.div
            ref={cardRef}
            className="swipe-toast__card"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            tabIndex={0}
            style={{ transform, opacity: fade }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onLostPointerCapture={onPointerUp}
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
            onFocus={onFocus}
            onBlur={onBlur}
            onKeyDown={onKeyDown}
          >
            {icon ? (
              <span className="swipe-toast__icon" aria-hidden="true">
                {icon}
              </span>
            ) : null}
            <span className="swipe-toast__body">
              <span className="swipe-toast__title">{title}</span>
              {description ? (
                <span className="swipe-toast__desc">{description}</span>
              ) : null}
            </span>
            {actionLabel ? (
              <button
                type="button"
                className="swipe-toast__action"
                onClick={onActionClick}
              >
                {actionLabel}
              </button>
            ) : null}
            {closeButton ? (
              <button
                type="button"
                className="swipe-toast__close"
                aria-label="Close"
                onClick={onCloseClick}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
            <i ref={fuseRef} className="swipe-toast__fuse" aria-hidden="true" />
          </m.div>
        </div>
      </div>
    </div>
  );
}

export default SwipeToast;
