import type { HoverHit, SceneDrawArgs } from "../canvas-types";
import {
  clamp01,
  easeOutBack,
  easeOutCubic,
  getWeekdayRow,
  MONTH_FMT,
} from "../stats";

const WEEKDAY_LABELS = [
  { row: 1, label: "Mon" },
  { row: 3, label: "Wed" },
  { row: 5, label: "Fri" },
];

export const GRID_DURATION_MS = 1450;

export function drawGridScene({
  ctx,
  compact,
  width,
  height,
  data,
  palette,
  progress,
  pointer,
}: SceneDrawArgs): HoverHit | null {
  const weeks = compact ? data.weeks.slice(-28) : data.weeks;
  const cols = Math.max(1, weeks.length);
  const labelColW = compact ? 0 : 34;
  const padX = compact ? 0 : 2;
  const padTop = compact ? 0 : 24;
  const padBottom = compact ? 0 : 26;

  const availW = width - padX * 2 - labelColW;
  const availH = height - padTop - padBottom;
  const gap = compact ? 2.5 : Math.max(2, Math.min(6, availW / (cols * 5.8)));
  const cellW = (availW - gap * (cols - 1)) / cols;
  const cellH = (availH - gap * 6) / 7;
  const cell = Math.max(3, Math.min(cellW, cellH));
  const gridW = cols * cell + (cols - 1) * gap;
  const gridH = 7 * cell + 6 * gap;
  const originX = padX + labelColW + (availW - gridW) / 2;
  const originY = padTop + (availH - gridH) / 2;
  const radius = Math.max(1.25, cell * 0.36);

  const labelFontSize =
    width < 520 ? 11 : Math.max(10, Math.min(12, cell * 0.72));
  ctx.font = `500 ${labelFontSize}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textBaseline = "middle";

  // Month labels
  let prevMonth = -1;
  let lastLabelX = -100;
  const minMonthGap = width < 520 ? 32 : 36;
  ctx.fillStyle = palette.inkMuted;
  ctx.textAlign = "left";
  weeks.forEach((week, col) => {
    const first = week.days[0];
    if (compact || !first) return;
    const date = new Date(`${first.date}T00:00:00Z`);
    const month = date.getUTCMonth();
    if (month !== prevMonth) {
      const x = originX + col * (cell + gap);
      if (
        x - lastLabelX >= minMonthGap &&
        x + ctx.measureText(MONTH_FMT.format(date)).width <= width
      ) {
        ctx.globalAlpha = easeOutCubic(clamp01(progress * 2.2 - col * 0.01));
        ctx.fillText(
          MONTH_FMT.format(date),
          x,
          originY - Math.max(12, cell * 0.9),
        );
        lastLabelX = x;
      }
      prevMonth = month;
    }
  });
  ctx.globalAlpha = 1;

  // Weekday labels
  if (labelColW > 0) {
    ctx.textAlign = "right";
    ctx.fillStyle = palette.inkMuted;
    ctx.globalAlpha = easeOutCubic(clamp01(progress * 2));
    for (const wd of WEEKDAY_LABELS) {
      const y = originY + wd.row * (cell + gap) + cell / 2;
      ctx.fillText(wd.label, originX - 10, y);
    }
    ctx.globalAlpha = 1;
  }

  let hover: HoverHit | null = null;

  weeks.forEach((week, col) => {
    week.days.forEach((day) => {
      const row = getWeekdayRow(day.date);
      const cx = originX + col * (cell + gap);
      const cy = originY + row * (cell + gap);

      // Diagonal wave entrance
      const delay = (col / cols) * 0.56 + (row / 6) * 0.14;
      const localT = clamp01((progress - delay) / 0.3);
      const scale = localT === 0 ? 0 : easeOutBack(localT);
      const alpha = easeOutCubic(localT);

      const isHovered =
        pointer !== null &&
        pointer.x >= cx - gap / 2 &&
        pointer.x <= cx + cell + gap / 2 &&
        pointer.y >= cy - gap / 2 &&
        pointer.y <= cy + cell + gap / 2;

      if (isHovered) {
        hover = { day, x: cx + cell / 2, y: cy };
      }

      if (alpha <= 0.01) return;

      const size = cell * Math.max(0, scale) * (isHovered ? 1.18 : 1);
      const drawX = cx + (cell - size) / 2;
      const drawY = cy + (cell - size) / 2;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = palette.levels[day.level];
      ctx.beginPath();
      ctx.roundRect(drawX, drawY, size, size, radius);
      ctx.fill();

      if (isHovered) {
        ctx.strokeStyle = palette.ink;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();
    });
  });

  if (compact) return hover;

  // Subtle bottom-right legend
  const legY = Math.min(
    height - (width < 520 ? 8 : 20),
    originY + gridH + (width < 520 ? 20 : Math.max(18, cell * 1.1)),
  );
  const sw = width < 520 ? 5 : Math.max(8, Math.min(11, cell * 0.72));
  ctx.globalAlpha = easeOutCubic(clamp01(progress * 1.5 - 0.3));
  ctx.font = `500 10px "JetBrains Mono", ui-monospace, monospace`;
  const lessW = ctx.measureText("LESS").width;
  const moreW = ctx.measureText("MORE").width;
  const swatchesW = 5 * sw + 4 * 3;
  const legendGap = 7;
  const totalLegW = lessW + legendGap + swatchesW + legendGap + moreW;
  const legX = originX + gridW - totalLegW;

  ctx.fillStyle = palette.inkMuted;
  ctx.textAlign = "left";
  ctx.fillText("LESS", legX, legY);
  const startX = legX + lessW + legendGap;
  ([0, 1, 2, 3, 4] as const).forEach((lvl, i) => {
    ctx.fillStyle = palette.levels[lvl];
    ctx.beginPath();
    ctx.roundRect(startX + i * (sw + 3), legY - sw / 2, sw, sw, 2);
    ctx.fill();
  });
  ctx.fillStyle = palette.inkMuted;
  ctx.fillText("MORE", startX + swatchesW + legendGap, legY);
  ctx.globalAlpha = 1;

  return hover;
}
