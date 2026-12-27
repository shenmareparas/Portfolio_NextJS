"use client";

import { useRef, useState, type PointerEvent } from "react";
import { CHESS_WEEKLY_ACTIVE_USERS } from "@/data/chess-analytics";

const W = 600;
const H = 260;
const PAD_L = 40;
const PAD_R = 38;
const PAD_T = 26;
const PAD_B = 28;
const MAX_MAU = 62000;
const MAX_DAU = 11000;

const CHART_W = W - PAD_L - PAD_R;
const CHART_H = H - PAD_T - PAD_B;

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

function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-");
  return `${MONTH_SHORT[Number(m) - 1]} ${Number(d)}, ${y}`;
}

function buildLinePath(points: [number, number][]): string {
  if (points.length === 0) return "";
  return points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
}

const MAU_POINTS: [number, number][] = CHESS_WEEKLY_ACTIVE_USERS.map(
  (pt, i) => [
    PAD_L + (i / (CHESS_WEEKLY_ACTIVE_USERS.length - 1)) * CHART_W,
    PAD_T + CHART_H - (pt.mau / MAX_MAU) * CHART_H,
  ],
);

const DAU_POINTS: [number, number][] = CHESS_WEEKLY_ACTIVE_USERS.map(
  (pt, i) => [
    PAD_L + (i / (CHESS_WEEKLY_ACTIVE_USERS.length - 1)) * CHART_W,
    PAD_T + CHART_H - (pt.dau / MAX_DAU) * CHART_H,
  ],
);

const MAU_PATH = buildLinePath(MAU_POINTS);
const DAU_PATH = buildLinePath(DAU_POINTS);
const MAU_AREA = `${MAU_PATH} L${(PAD_L + CHART_W).toFixed(1)},${(PAD_T + CHART_H).toFixed(1)} L${PAD_L},${(PAD_T + CHART_H).toFixed(1)} Z`;

const MONTH_TICKS = CHESS_WEEKLY_ACTIVE_USERS.reduce<
  { idx: number; label: string; x: number }[]
>((acc, pt, idx) => {
  const m = Number(pt.date.split("-")[1]) - 1;
  const label = MONTH_SHORT[m];
  if (acc.length === 0 || acc[acc.length - 1].label !== label) {
    acc.push({ idx, label, x: MAU_POINTS[idx][0] });
  }
  return acc;
}, []);

export function ActiveUsersChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const active =
    hoveredIdx !== null
      ? CHESS_WEEKLY_ACTIVE_USERS[hoveredIdx]
      : CHESS_WEEKLY_ACTIVE_USERS[CHESS_WEEKLY_ACTIVE_USERS.length - 1];
  const activeX =
    hoveredIdx !== null ? MAU_POINTS[hoveredIdx][0] : MAU_POINTS.at(-1)![0];
  const activeMauY =
    hoveredIdx !== null ? MAU_POINTS[hoveredIdx][1] : MAU_POINTS.at(-1)![1];
  const activeDauY =
    hoveredIdx !== null ? DAU_POINTS[hoveredIdx][1] : DAU_POINTS.at(-1)![1];

  const stickiness = ((active.dau / active.mau) * 100).toFixed(1);

  function selectFromClientX(clientX: number) {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const viewX = ((clientX - rect.left) / Math.max(1, rect.width)) * W;
    const ratio = (viewX - PAD_L) / CHART_W;
    const idx = Math.min(
      CHESS_WEEKLY_ACTIVE_USERS.length - 1,
      Math.max(0, Math.round(ratio * (CHESS_WEEKLY_ACTIVE_USERS.length - 1))),
    );
    setHoveredIdx(idx);
  }

  function handlePointerDown(e: PointerEvent<SVGSVGElement>) {
    selectFromClientX(e.clientX);
  }

  function handlePointerMove(e: PointerEvent<SVGSVGElement>) {
    if (e.pointerType === "mouse" || e.buttons > 0 || e.pressure > 0) {
      selectFromClientX(e.clientX);
    }
  }

  function handlePointerLeave(e: PointerEvent<SVGSVGElement>) {
    if (e.pointerType === "mouse") {
      setHoveredIdx(null);
    }
  }

  return (
    <figure className="my-2 border-y border-border/60 py-6">
      <figcaption className="flex flex-wrap items-start justify-between gap-3 sm:gap-4 pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Active users (2026 weekly)
          </p>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <div className="flex items-baseline gap-1.5">
              <span
                className="h-2 w-2 rounded-full bg-foreground/65"
                aria-hidden="true"
              />
              <span className="text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                {active.mau.toLocaleString("en-US")}
              </span>
              <span className="text-xs text-muted-foreground">MAU</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span
                className="h-2 w-2 rounded-full bg-[#227A51] dark:bg-[#2EA66E]"
                aria-hidden="true"
              />
              <span className="text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                {active.dau.toLocaleString("en-US")}
              </span>
              <span className="text-xs text-muted-foreground">DAU</span>
            </div>
            <span className="text-xs tabular-nums text-muted-foreground">
              {stickiness}% stickiness
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {formatDate(active.date)}
            {active.milestone ? ` · Shipped ${active.milestone}` : ""}
            {hoveredIdx !== null ? (
              <button
                type="button"
                onClick={() => setHoveredIdx(null)}
                className="ml-2 font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Reset
              </button>
            ) : (
              " · Drag or hover to inspect"
            )}
          </p>
        </div>
      </figcaption>

      <div className="pt-4">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full cursor-crosshair select-none overflow-visible touch-pan-y"
          role="img"
          aria-label="Weekly 2026 DAU and MAU chart showing a July trough near 1,485 DAU and 21,302 MAU rebounding to 9,676 DAU and 57,219 MAU on December 24."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <defs>
            <linearGradient id="chess-mau-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0, 20000, 40000, 60000].map((val) => {
            const y = PAD_T + CHART_H - (val / MAX_MAU) * CHART_H;
            return (
              <g key={val}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={W - PAD_R}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity="0.1"
                  strokeDasharray="3 4"
                />
                <text
                  x={PAD_L - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="12"
                  fill="currentColor"
                  fillOpacity="0.55"
                >
                  {val === 0 ? "0" : `${val / 1000}k`}
                </text>
              </g>
            );
          })}

          {[0, 3000, 6000, 9000].map((val) => {
            const y = PAD_T + CHART_H - (val / MAX_DAU) * CHART_H;
            return (
              <text
                key={val}
                x={W - PAD_R + 8}
                y={y + 4}
                textAnchor="start"
                fontSize="12"
                className="fill-[#227A51] dark:fill-[#2EA66E]"
                fillOpacity="0.9"
              >
                {val === 0 ? "0" : `${val / 1000}k`}
              </text>
            );
          })}

          {CHESS_WEEKLY_ACTIVE_USERS.map((pt, idx) => {
            if (!pt.milestone) return null;
            const label =
              pt.milestone === "v1.0.2"
                ? "v1.0.2"
                : pt.milestone === "v1.0.3–v1.0.5"
                  ? "Stockfish"
                  : pt.milestone === "v1.0.7"
                    ? "v1.0.7–v1.0.9"
                    : null;

            return (
              <g key={pt.date} aria-hidden="true">
                <line
                  x1={MAU_POINTS[idx][0]}
                  y1={PAD_T}
                  x2={MAU_POINTS[idx][0]}
                  y2={PAD_T + CHART_H}
                  stroke="currentColor"
                  strokeOpacity={label ? "0.18" : "0.08"}
                  strokeDasharray="2 3"
                />
                {label && (
                  <text
                    x={MAU_POINTS[idx][0]}
                    y={PAD_T - 8}
                    textAnchor="middle"
                    fontSize="10"
                    fill="currentColor"
                    fillOpacity="0.6"
                    className="hidden sm:block"
                  >
                    {label}
                  </text>
                )}
              </g>
            );
          })}

          <path d={MAU_AREA} fill="url(#chess-mau-fill)" />
          <path
            d={MAU_PATH}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d={DAU_PATH}
            fill="none"
            className="stroke-[#227A51] dark:stroke-[#2EA66E]"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />

          <line
            x1={activeX}
            y1={PAD_T}
            x2={activeX}
            y2={PAD_T + CHART_H}
            stroke="currentColor"
            strokeOpacity={hoveredIdx !== null ? "0.28" : "0"}
            strokeWidth="1"
          />
          {hoveredIdx !== null && (
            <circle
              cx={activeX}
              cy={activeDauY}
              r="7"
              className="fill-[#227A51]/20 dark:fill-[#2EA66E]/25"
              aria-hidden="true"
            />
          )}
          <circle
            cx={activeX}
            cy={activeMauY}
            r="3.5"
            className="fill-background stroke-foreground/70"
            strokeWidth="1.75"
          />
          <circle
            cx={activeX}
            cy={activeDauY}
            r="3.5"
            className="fill-[#227A51] dark:fill-[#2EA66E] stroke-background"
            strokeWidth="1.75"
          />

          {MONTH_TICKS.map((tick, i) => (
            <text
              key={tick.label}
              x={tick.x}
              y={H - 6}
              textAnchor="middle"
              fontSize="11.5"
              fill="currentColor"
              fillOpacity="0.55"
              className={
                i % 2 === 0 || i === MONTH_TICKS.length - 1
                  ? undefined
                  : "hidden sm:block"
              }
            >
              {tick.label}
            </text>
          ))}

          {CHESS_WEEKLY_ACTIVE_USERS.map((pt, idx) => {
            const x = MAU_POINTS[idx][0];
            const step = CHART_W / (CHESS_WEEKLY_ACTIVE_USERS.length - 1);
            return (
              <rect
                key={pt.date}
                x={x - step / 2}
                y={PAD_T}
                width={step}
                height={CHART_H}
                fill="transparent"
                onPointerEnter={() => setHoveredIdx(idx)}
                onPointerDown={() => setHoveredIdx(idx)}
              />
            );
          })}
        </svg>

        <p className="mt-3 text-[11px] text-muted-foreground">
          Left axis: MAU · Right axis: DAU. Dec 22–24 values are marked
          preliminary in Google Play Console.
        </p>
      </div>
    </figure>
  );
}
