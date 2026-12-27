"use client";

import { useRef, useState, type PointerEvent } from "react";
import { CHESS_MONTHLY_ACQUISITIONS } from "@/data/chess-analytics";

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MAX_VALUE = 40000;
const TICK_INDEXES = new Set([0, 4, 10, 16, 22, 28, 34, 39]);
const MOBILE_TICK_INDEXES = new Set([0, 16, 28, 39]);

function formatMonth(month: string): string {
  const [year, m] = month.split("-");
  return `${MONTH_SHORT[Number(m) - 1]} ${year}`;
}

function formatShortMonth(month: string): string {
  const [year, m] = month.split("-");
  return `${MONTH_SHORT[Number(m) - 1]} '${year.slice(2)}`;
}

export function AcquisitionsChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const active =
    hoveredIdx !== null ? CHESS_MONTHLY_ACQUISITIONS[hoveredIdx] : null;

  function selectFromClientX(clientX: number) {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = (clientX - rect.left) / Math.max(1, rect.width);
    const idx = Math.min(
      CHESS_MONTHLY_ACQUISITIONS.length - 1,
      Math.max(0, Math.floor(ratio * CHESS_MONTHLY_ACQUISITIONS.length)),
    );
    setHoveredIdx((prev) => (prev === idx ? prev : idx));
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" || e.buttons > 0 || e.pressure > 0) {
      selectFromClientX(e.clientX);
    }
  }

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") {
      selectFromClientX(e.clientX);
    }
  }

  function handlePointerLeave(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse") {
      setHoveredIdx(null);
    }
  }

  return (
    <figure className="my-2 border-y border-border/60 py-6">
      <figcaption className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Monthly device acquisitions
          </p>
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span
              className="h-2 w-2 self-center rounded-full bg-[#227A51] dark:bg-[#2EA66E]"
              aria-hidden="true"
            />
            <span className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-foreground">
              {active ? active.value.toLocaleString("en-US") : "961,673"}
            </span>
            <span className="text-xs text-muted-foreground">
              {active ? formatMonth(active.month) : "Sep 2023 – Dec 24, 2026"}
            </span>
            {active && (
              <button
                type="button"
                onClick={() => setHoveredIdx(null)}
                className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Reset
              </button>
            )}
          </div>
          <p className="text-xs text-muted-foreground min-h-4">
            {active?.note ??
              "Hover or drag across bars to inspect volume and releases."}
          </p>
        </div>

        <div className="sm:text-right tabular-nums">
          <p className="text-sm font-semibold text-[#227A51] dark:text-[#2EA66E]">
            35.6k in Dec*
          </p>
          <p className="text-[11px] text-muted-foreground">
            Peak day: 2,028 (Dec 19)
          </p>
        </div>
      </figcaption>

      <div className="pt-5 sm:pt-6">
        <div className="relative h-44 sm:h-60">
          {[0, 10000, 20000, 30000, 40000].map((tick) => {
            const bottom = (tick / MAX_VALUE) * 100;
            return (
              <div
                key={tick}
                className="pointer-events-none absolute inset-x-0 flex items-center gap-2 sm:gap-3"
                style={{ bottom: `${bottom}%` }}
                aria-hidden="true"
              >
                <span className="w-6 sm:w-7 shrink-0 text-right text-[10px] sm:text-[11px] tabular-nums text-muted-foreground">
                  {tick === 0 ? "0" : `${tick / 1000}k`}
                </span>
                <div className="h-px flex-1 border-t border-dashed border-border/60" />
              </div>
            );
          })}

          <div
            ref={trackRef}
            className="absolute inset-y-0 left-8 sm:left-10 right-0 flex items-end gap-[2px] sm:gap-[3px] touch-pan-y select-none"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            role="group"
            aria-label="Monthly device acquisitions from September 2023 to December 2026, totaling 961,673 devices. Reached a July 2026 low of 9,884 and rebounded to 35,593 through December 24."
          >
            {CHESS_MONTHLY_ACQUISITIONS.map((item, idx) => {
              const heightPct = Math.max(2, (item.value / MAX_VALUE) * 100);
              const isActive = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && !isActive;

              return (
                <button
                  key={item.month}
                  type="button"
                  aria-label={`${formatMonth(item.month)}: ${item.value.toLocaleString("en-US")} acquisitions${item.note ? `, ${item.note}` : ""}`}
                  onClick={() =>
                    setHoveredIdx((prev) => (prev === idx ? null : idx))
                  }
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  className="group relative flex h-full flex-1 items-end focus-visible:outline-none"
                >
                  <span
                    className={[
                      "block w-full rounded-t-[3px] transition-opacity duration-75",
                      isActive
                        ? "bg-[#227A51] dark:bg-[#2EA66E]"
                        : "bg-foreground/20 dark:bg-foreground/25",
                      isDimmed ? "opacity-40" : "opacity-100",
                    ].join(" ")}
                    style={{ height: `${heightPct}%` }}
                  />
                  {item.note && (
                    <span
                      className="pointer-events-none absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-muted-foreground/60"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3.5 sm:mt-4 flex pl-8 sm:pl-10 text-[10px] sm:text-[11px] tabular-nums text-muted-foreground">
          {CHESS_MONTHLY_ACQUISITIONS.map((item, idx) => (
            <div key={item.month} className="flex-1 text-center">
              {TICK_INDEXES.has(idx) ? (
                <span
                  className={[
                    "whitespace-nowrap",
                    MOBILE_TICK_INDEXES.has(idx)
                      ? "inline"
                      : "hidden sm:inline",
                  ].join(" ")}
                >
                  {formatShortMonth(item.month)}
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <p className="mt-4 text-[11px] text-muted-foreground">
          *Dec 2026 covers Dec 1–24 only (single-day peak: 2,028 on Dec 19).
          Dots mark notable releases or milestones.
        </p>
      </div>
    </figure>
  );
}
