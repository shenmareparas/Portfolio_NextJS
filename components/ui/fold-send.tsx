"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { m, useReducedMotion } from "framer-motion";
import { triggerMobileHaptic } from "@/lib/haptics";
import "./fold-send.css";

type FoldStage = "ready" | "fold" | "wait" | "fly" | "done" | "error";

export interface FoldSendProps {
  onSend?: () => void | Promise<void>;
  onSuccess?: () => void;
  onError?: (reason: unknown) => void;
  label?: string;
  pendingLabel?: string;
  successLabel?: string;
  retryLabel?: string;
  background?: string;
  color?: string;
  successColor?: string;
  errorColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  foldDuration?: number;
  flightDuration?: number;
  resetDelay?: number;
  disabled?: boolean;
  className?: string;
  buttonRef?: RefObject<HTMLButtonElement | null>;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const FOLDS: ReadonlyArray<{
  id: string;
  start: string;
  mid: string;
  end: string;
  isShade: boolean;
}> = [
  {
    id: "wing",
    start:
      "M4 12 Q2 11 4 10.4 L26 3.8 Q29 3 28 6 L21 28 Q20.4 30 19.3 28 L14 18 Q13.8 17.5 13.2 17.2 Z",
    mid: "M4 11 Q2 10 4 10 L28 9 Q30 9 28 11 L9 23 Q7 24 8 22 L12 16 Q12.5 15 11 14.5 Z",
    end: "M4 9 Q2 7 5 7.4 L29 11 Q31 11.4 29 13 L9 27 Q7 28 8 26 L11 16 Q11.2 15.4 10.5 15 Z",
    isShade: false,
  },
  {
    id: "crease",
    start: "M14 18 L27.5 4.5",
    mid: "M12 15 L28 10",
    end: "M11 15.5 L29 12",
    isShade: false,
  },
  {
    id: "shade",
    start: "M14 18 L14 18 L14 18",
    mid: "M12 15 L9 22 L15 18",
    end: "M11 15.5 L16 22 L17 14.5",
    isShade: true,
  },
];

function getButtonText(
  stage: FoldStage,
  label: string,
  pendingLabel: string,
  successLabel: string,
  retryLabel: string,
): string {
  if (stage === "done") return successLabel;
  if (stage === "error") return retryLabel;
  if (stage === "fold" || stage === "wait" || stage === "fly") {
    return pendingLabel;
  }
  return label;
}

function getButtonCursor(
  disabled: boolean,
  pending: boolean,
  done: boolean,
): string {
  if (disabled) return "not-allowed";
  if (pending) return "progress";
  if (done) return "default";
  return "pointer";
}

function getSrStatus(
  pending: boolean,
  done: boolean,
  failed: boolean,
  pendingLabel: string,
  successLabel: string,
): string {
  if (pending) return pendingLabel;
  if (done) return successLabel;
  if (failed) return "Send failed";
  return "";
}

function getSurfaceClipPath(
  pending: boolean,
  width: number,
  height: number,
  radius: number,
): string {
  const baseRadius = Math.min(height / 2, radius);
  if (pending) {
    const rightInset = Math.max(0, width - height);
    return `inset(0px ${rightInset}px 0px 0px round ${height / 2}px)`;
  }
  return `inset(0px 0px 0px 0px round ${baseRadius}px)`;
}

function FoldSendStatusIcon({
  failed,
  reduce,
  weight,
  successColor,
  errorColor,
}: {
  failed: boolean;
  reduce: boolean;
  weight: number;
  successColor: string;
  errorColor: string;
}) {
  return (
    <m.svg
      key="status"
      className="fold-send__paper"
      viewBox="0 0 32 32"
      fill="none"
      stroke={failed ? errorColor : successColor}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.6"
      initial={
        reduce
          ? false
          : { scale: 0.65, rotate: failed ? -120 : -10, opacity: 0 }
      }
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ duration: weight, ease: EASE }}
    >
      {failed ? (
        <path d="M5 11 A12 12 0 1 1 5 21 M5 4 V12 H13" />
      ) : (
        <m.path
          d="M5.5 16 L12.5 23 L26.5 9"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: weight, ease: EASE }}
        />
      )}
    </m.svg>
  );
}

function FoldSendTrail({ flight }: { flight: number }) {
  return (
    <svg
      aria-hidden="true"
      className="fold-send__trail"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <m.path
        d="M-6 17 Q55 14 148 -114"
        initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
        animate={{
          pathLength: [0, 0.16, 0.28, 0],
          pathOffset: [0, 0, 0.24, 0.98],
          opacity: [0, 0.5, 0.36, 0],
        }}
        transition={{
          duration: flight / 1000,
          times: [0, 0.4, 0.7, 1],
          ease: "easeIn",
        }}
        strokeWidth={2}
      />
      <m.path
        d="M2 23 Q45 22 103 -42"
        initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
        animate={{
          pathLength: [0, 0.16, 0.28, 0],
          pathOffset: [0, 0, 0.24, 0.98],
          opacity: [0, 0.5, 0.36, 0],
        }}
        transition={{
          duration: flight / 1000,
          times: [0, 0.4, 0.7, 1],
          ease: "easeIn",
        }}
        strokeWidth={1.5}
      />
    </svg>
  );
}

function FoldSendPlane({
  stage,
  pending,
  flying,
  waiting,
  reduce,
  fold,
  flight,
  height,
  travel,
}: {
  stage: FoldStage;
  pending: boolean;
  flying: boolean;
  waiting: boolean;
  reduce: boolean;
  fold: number;
  flight: number;
  height: number;
  travel: number;
}) {
  const planeAnimate =
    flying && !reduce
      ? {
          x: [0, -6, travel * 0.15, travel * 0.57, travel],
          y: [0, 2, -height * 0.1, -height * 0.76, -height * 2.2],
          rotate: [0, 6, -6, -23, -43],
          rotateX: [0, 23, 4, -24, -55],
          scale: [1, 0.94, 1.1, 0.94, 0.55],
          opacity: [1, 1, 1, 0.92, 0],
        }
      : waiting
        ? { y: [0, -2, 0], rotate: [0, -4, 0] }
        : { scale: 1, opacity: 1, x: 0, y: 0, rotate: 0, rotateX: 0 };

  const planeTransition = flying
    ? {
        duration: flight / 1000,
        times: [0, 0.18, 0.46, 0.74, 1],
        ease: "easeIn" as const,
      }
    : waiting
      ? { duration: 1.15, ease: "easeInOut" as const, repeat: Infinity }
      : { duration: reduce ? 0 : 0.18 };

  const isFolding = stage === "fold" && !reduce;

  return (
    <>
      {flying && !reduce && <FoldSendTrail flight={flight} />}
      <m.span
        key="plane"
        className="fold-send__plane"
        initial={reduce ? false : { scale: 0.86, opacity: 0 }}
        animate={planeAnimate}
        transition={planeTransition}
      >
        <m.svg
          className="fold-send__paper"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={
            isFolding
              ? {
                  scale: [1, 0.86, 1],
                  rotate: [0, -16, 0],
                  rotateX: [0, 58, -10, 0],
                  rotateY: [0, 20, 0],
                }
              : { scale: 1, rotate: 0, rotateX: 0, rotateY: 0 }
          }
          transition={{ duration: fold / 1000, ease: "easeInOut" }}
        >
          {FOLDS.map((part) => (
            <m.path
              key={part.id}
              initial={false}
              fill="currentColor"
              fillOpacity={part.isShade ? 0.29 : 0}
              strokeWidth={part.isShade ? 1.45 : 2.15}
              animate={{
                d: isFolding
                  ? [part.start, part.mid, part.end]
                  : pending
                    ? part.end
                    : part.start,
                opacity: part.isShade ? (pending ? 0.85 : 0) : 1,
              }}
              transition={{
                duration: stage === "fold" ? fold / 1000 : 0,
                ease: "easeInOut",
              }}
            />
          ))}
        </m.svg>
      </m.span>
    </>
  );
}

function useFoldSendState({
  disabled,
  fold,
  flight,
  resetDelay,
  onSend,
  onSuccess,
  onError,
}: {
  disabled: boolean;
  fold: number;
  flight: number;
  resetDelay: number;
  onSend?: () => void | Promise<void>;
  onSuccess?: () => void;
  onError?: (reason: unknown) => void;
}) {
  const [stage, setStage] = useState<FoldStage>("ready");
  const lockRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const versionRef = useRef(0);

  useEffect(() => {
    return () => {
      versionRef.current += 1;
      clearTimeout(timerRef.current);
    };
  }, []);

  const send = () => {
    if (disabled || lockRef.current) return;
    triggerMobileHaptic("medium");
    lockRef.current = true;
    const token = ++versionRef.current;
    const active = () => token === versionRef.current;
    const later = (ms: number, fn: () => void) => {
      timerRef.current = setTimeout(() => {
        if (active()) fn();
      }, ms);
    };
    const finish = () => {
      setStage("done");
      later(Math.max(0, resetDelay), () => {
        setStage("ready");
        lockRef.current = false;
      });
      onSuccess?.();
    };
    let folded = false;
    let result: "pending" | "sent" | "failed" = "pending";
    let error: unknown;

    const settle = () => {
      if (!active() || !folded) return;
      if (result === "pending") {
        setStage("wait");
        return;
      }
      if (result === "failed") {
        setStage("error");
        later(Math.max(0, resetDelay), () => {
          setStage("ready");
          lockRef.current = false;
        });
        onError?.(error);
        return;
      }
      if (!flight) {
        finish();
        return;
      }
      setStage("fly");
      later(flight, finish);
    };

    setStage("fold");
    later(fold, () => {
      folded = true;
      settle();
    });

    Promise.resolve()
      .then(() => (active() ? onSend?.() : undefined))
      .then(
        () => {
          result = "sent";
          settle();
        },
        (reason: unknown) => {
          error = reason;
          result = "failed";
          settle();
        },
      );
  };

  return { stage, send };
}

function FoldSendLabel({
  text,
  label,
  pending,
  showStatusText,
  reduce,
  weight,
  width,
  glyph,
}: {
  text: string;
  label: string;
  pending: boolean;
  showStatusText: boolean;
  reduce: boolean;
  weight: number;
  width: number;
  glyph: number;
}) {
  const displayText = showStatusText ? text : label;
  const opacityDelay = pending ? 0 : weight * 0.35;
  const opacityDuration = weight * (pending ? 0.22 : 0.58);
  const blur = pending && !reduce ? "blur(3px)" : "blur(0px)";

  return (
    <m.span
      className="fold-send__label"
      initial={false}
      animate={{
        opacity: pending ? 0 : 1,
        x: pending ? -6 : 0,
        filter: blur,
      }}
      transition={{
        duration: weight,
        ease: EASE,
        opacity: { duration: opacityDuration, delay: opacityDelay },
      }}
      style={{ display: pending ? "none" : "block" }}
    >
      <m.span
        className="fold-send__text"
        style={{
          width: "max-content",
          maxWidth: Math.max(0, width - glyph - 24),
        }}
        key={displayText}
        initial={reduce || pending ? false : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: weight * 0.8, ease: EASE }}
      >
        {displayText}
      </m.span>
    </m.span>
  );
}

function deriveFoldView(
  stage: FoldStage,
  reduce: boolean,
  disabled: boolean,
  width: number,
  height: number,
  radius: number,
  fold: number,
  label: string,
  pendingLabel: string,
  successLabel: string,
  retryLabel: string,
) {
  const pending = stage === "fold" || stage === "wait" || stage === "fly";
  const done = stage === "done";
  const failed = stage === "error";
  const flying = stage === "fly";
  const glyph = Math.round(height * 0.46);
  const weight = reduce ? 0 : Math.min(fold / 1000, 0.32);
  const collapseDelay = pending ? weight * 0.22 : 0;
  const waiting = stage === "wait" && !reduce;
  const travel = Math.min(width * 0.78, height * 2.35);
  const surfaceClipPath = getSurfaceClipPath(pending, width, height, radius);
  const isInteractive = !(disabled || pending || done || reduce);
  const text = getButtonText(
    stage,
    label,
    pendingLabel,
    successLabel,
    retryLabel,
  );
  const srStatus = getSrStatus(
    pending,
    done,
    failed,
    pendingLabel,
    successLabel,
  );
  const ariaLabel = failed ? `Send failed. ${retryLabel}` : text;
  const cursor = getButtonCursor(disabled, pending, done);

  return {
    pending,
    done,
    failed,
    flying,
    glyph,
    weight,
    collapseDelay,
    waiting,
    travel,
    surfaceClipPath,
    isInteractive,
    text,
    srStatus,
    ariaLabel,
    cursor,
  };
}

export function FoldSend({
  onSend,
  onSuccess,
  onError,
  label = "Send message",
  pendingLabel = "Sending",
  successLabel = "Sent",
  retryLabel = "Try again",
  background = "var(--primary)",
  color = "var(--primary-foreground)",
  successColor = "#22c55e",
  errorColor = "#ef4444",
  width = 166,
  height = 50,
  radius = 15,
  foldDuration = 480,
  flightDuration = 570,
  resetDelay = 1700,
  disabled = false,
  className = "",
  buttonRef,
}: FoldSendProps) {
  const reduce = Boolean(useReducedMotion());
  const fold = reduce ? 0 : Math.max(0, foldDuration);
  const flight = reduce ? 0 : Math.max(0, flightDuration);
  const { stage, send } = useFoldSendState({
    disabled,
    fold,
    flight,
    resetDelay,
    onSend,
    onSuccess,
    onError,
  });
  const view = deriveFoldView(
    stage,
    reduce,
    disabled,
    width,
    height,
    radius,
    fold,
    label,
    pendingLabel,
    successLabel,
    retryLabel,
  );

  const pendingPad = Math.round((height - view.glyph) / 2);

  return (
    <m.button
      ref={buttonRef}
      type="button"
      className={["fold-send", className].filter(Boolean).join(" ")}
      data-state={stage}
      disabled={disabled}
      aria-label={view.ariaLabel}
      aria-disabled={disabled || view.pending || view.done}
      aria-busy={view.pending}
      onClick={send}
      style={
        {
          color,
          width,
          height,
          borderRadius: Math.min(height / 2, radius),
          fontSize: Math.min(18, Math.max(13, height * 0.295)),
          cursor: view.cursor,
          opacity: disabled ? 0.5 : 1,
          "--fold-send-pad": `${pendingPad}px`,
        } as React.CSSProperties
      }
      initial={false}
      whileTap={view.isInteractive ? { scale: 0.965 } : undefined}
      transition={{ scale: { type: "spring", stiffness: 520, damping: 27 } }}
    >
      <m.span
        aria-hidden="true"
        className="fold-send__surface"
        style={{
          background,
          borderRadius: Math.min(height / 2, radius),
        }}
        initial={false}
        animate={{ clipPath: view.surfaceClipPath }}
        transition={{
          duration: view.weight,
          ease: EASE,
          delay: view.collapseDelay,
        }}
      />
      <span className="fold-send__row" aria-hidden="true">
        <span
          className="fold-send__tile"
          style={{ width: view.glyph, height: view.glyph }}
        >
          {view.failed || view.done ? (
            <FoldSendStatusIcon
              failed={view.failed}
              reduce={reduce}
              weight={view.weight}
              successColor={successColor}
              errorColor={errorColor}
            />
          ) : (
            <FoldSendPlane
              stage={stage}
              pending={view.pending}
              flying={view.flying}
              waiting={view.waiting}
              reduce={reduce}
              fold={fold}
              flight={flight}
              height={height}
              travel={view.travel}
            />
          )}
        </span>
        <FoldSendLabel
          text={view.text}
          label={label}
          pending={view.pending}
          showStatusText={view.done || view.failed}
          reduce={reduce}
          weight={view.weight}
          width={width}
          glyph={view.glyph}
        />
      </span>
      <span className="fold-send__sr" role="status">
        {view.srStatus}
      </span>
    </m.button>
  );
}

export default FoldSend;
