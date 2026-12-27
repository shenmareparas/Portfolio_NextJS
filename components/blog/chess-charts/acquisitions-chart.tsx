"use client";

import { useState } from "react";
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
  const active =
    hoveredIdx !== null ? CHESS_MONTHLY_ACQUISITIONS[hoveredIdx] : null;

  return (
    <figure className="my-2 border-y border-border/60 py-6">
      <figcaption className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Monthly device acquisitions
          </p>
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-foreground">
              {active ? active.value.toLocaleString("en-US") : "961,673"}
            </span>
            <span className="text-xs text-muted-foreground">
              {active ? formatMonth(active.month) : "Sep 2023 – Dec 24, 2026"}
            </span>
          </div>
          <p className="text-xs text-muted-foreground min-h-4">
            {active?.note ??
              "Hover or tap any bar to inspect volume and major releases."}
          </p>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-[2px] bg-foreground/20"
              aria-hidden="true"
            />
            2023–Oct &apos;26
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-[2px] bg-[#0f766e] dark:bg-[#2dd4bf]"
              aria-hidden="true"
            />
            Nov–Dec rebound
          </span>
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
            className="absolute inset-y-0 left-8 sm:left-10 right-0 flex items-end gap-[2px] sm:gap-[3px]"
            onPointerLeave={() => setHoveredIdx(null)}
            role="group"
            aria-label="Monthly device acquisitions from September 2023 to December 2026, totaling 961,673 devices. Reached a July 2026 low of 9,884 and rebounded to 35,593 through December 24."
          >
            {CHESS_MONTHLY_ACQUISITIONS.map((item, idx) => {
              const heightPct = Math.max(2, (item.value / MAX_VALUE) * 100);
              const isRebound = item.month >= "2026-11";
              const isLow = item.month === "2026-07";
              const isActive = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && !isActive;

              return (
                <button
                  key={item.month}
                  type="button"
                  aria-label={`${formatMonth(item.month)}: ${item.value.toLocaleString("en-US")} acquisitions${item.note ? `, ${item.note}` : ""}`}
                  onPointerEnter={() => setHoveredIdx(idx)}
                  onClick={() =>
                    setHoveredIdx((prev) => (prev === idx ? null : idx))
                  }
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  className="group relative flex h-full flex-1 items-end focus-visible:outline-none"
                >
                  <span
                    className={[
                      "block w-full rounded-t-[3px] transition-opacity duration-150",
                      isRebound
                        ? "bg-[#0f766e] dark:bg-[#2dd4bf]"
                        : isLow
                          ? "bg-foreground/60 dark:bg-foreground/65"
                          : item.month >= "2026-08"
                            ? "bg-[#0f766e]/45 dark:bg-[#2dd4bf]/40"
                            : "bg-foreground/15 dark:bg-foreground/20",
                      isDimmed ? "opacity-35" : "opacity-100",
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
