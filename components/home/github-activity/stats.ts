import type { ContributionDay } from "@/types/github";

export const SHORT_DATE_FMT = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const MONTH_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

export function formatShortDate(isoDate: string): string {
  return SHORT_DATE_FMT.format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatDayTooltip(day: ContributionDay): string {
  const dateLabel = formatShortDate(day.date);
  if (day.count === 0) return `No contributions on ${dateLabel}`;
  if (day.count === 1) return `1 contribution on ${dateLabel}`;
  return `${day.count.toLocaleString("en-US")} contributions on ${dateLabel}`;
}

export function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

export function easeOutBack(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  const c1 = 1.45;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(clamped - 1, 3) + c1 * Math.pow(clamped - 1, 2);
}

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function getWeekdayRow(isoDate: string): number {
  return new Date(`${isoDate}T00:00:00Z`).getUTCDay();
}
