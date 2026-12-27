export interface MonthlyAcquisition {
  month: string;
  value: number;
  note?: string;
}

export interface WeeklyActiveUsers {
  date: string;
  dau: number;
  mau: number;
  milestone?: string;
}

export interface RetentionComparison {
  label: string;
  apr: number;
  dec: number;
  peak: number;
  peakDate: string;
}

export interface AnnualRating {
  year: string;
  avg: number;
  count: number;
}

export const CHESS_MONTHLY_ACQUISITIONS: MonthlyAcquisition[] = [
  { month: "2023-09", value: 2769, note: "First full month on Google Play" },
  { month: "2023-10", value: 7315 },
  { month: "2023-11", value: 11877 },
  { month: "2023-12", value: 15493 },
  { month: "2024-01", value: 18531 },
  { month: "2024-02", value: 16054 },
  { month: "2024-03", value: 18066 },
  { month: "2024-04", value: 18121 },
  { month: "2024-05", value: 24365 },
  { month: "2024-06", value: 29705, note: "First 1k+ single day (Jun 7)" },
  { month: "2024-07", value: 25729 },
  { month: "2024-08", value: 28549 },
  { month: "2024-09", value: 28826 },
  { month: "2024-10", value: 32378 },
  { month: "2024-11", value: 30747 },
  { month: "2024-12", value: 35080 },
  { month: "2025-01", value: 32607 },
  { month: "2025-02", value: 27951 },
  { month: "2025-03", value: 29234 },
  { month: "2025-04", value: 27747 },
  { month: "2025-05", value: 29490 },
  { month: "2025-06", value: 37583, note: "All-time monthly peak" },
  { month: "2025-07", value: 35363 },
  { month: "2025-08", value: 37553 },
  { month: "2025-09", value: 35501 },
  { month: "2025-10", value: 35143, note: "Peak installed audience: 76,642" },
  { month: "2025-11", value: 20941 },
  { month: "2025-12", value: 31923, note: "v1.0.1 rolled out (Dec 11–14)" },
  { month: "2026-01", value: 31526 },
  { month: "2026-02", value: 30492 },
  { month: "2026-03", value: 24517, note: "v1.0.2 refactor & Zobrist AI" },
  { month: "2026-04", value: 16424 },
  { month: "2026-05", value: 16475 },
  { month: "2026-06", value: 12933, note: "AdMob integration (Jun 24)" },
  {
    month: "2026-07",
    value: 9884,
    note: "v1.0.3–v1.0.6: Stockfish + review prompt",
  },
  { month: "2026-08", value: 11602 },
  {
    month: "2026-09",
    value: 11713,
    note: "Captured pieces & promotion tracking",
  },
  { month: "2026-10", value: 14409, note: "Piece guide & practice reminders" },
  {
    month: "2026-11",
    value: 21460,
    note: "v1.0.7: multistockfish + chessground",
  },
  {
    month: "2026-12",
    value: 35593,
    note: "Dec 1–24 only · v1.0.8 & v1.0.9 + listing refresh",
  },
];

export const CHESS_WEEKLY_ACTIVE_USERS: WeeklyActiveUsers[] = [
  { date: "2026-01-01", dau: 4151, mau: 49061 },
  { date: "2026-01-08", dau: 3664, mau: 50430 },
  { date: "2026-01-15", dau: 3867, mau: 50272 },
  { date: "2026-01-22", dau: 3556, mau: 47503 },
  { date: "2026-01-29", dau: 3718, mau: 45367 },
  { date: "2026-02-05", dau: 3803, mau: 45290 },
  { date: "2026-02-12", dau: 3823, mau: 45419 },
  { date: "2026-02-19", dau: 3981, mau: 47269 },
  { date: "2026-02-26", dau: 3832, mau: 47795 },
  { date: "2026-03-05", dau: 3571, mau: 47705 },
  { date: "2026-03-12", dau: 3273, mau: 46669, milestone: "v1.0.2" },
  { date: "2026-03-19", dau: 3292, mau: 43763 },
  { date: "2026-03-26", dau: 2899, mau: 42153 },
  { date: "2026-04-02", dau: 2846, mau: 41360 },
  { date: "2026-04-09", dau: 2460, mau: 39423 },
  { date: "2026-04-16", dau: 2362, mau: 37371 },
  { date: "2026-04-23", dau: 2368, mau: 34635 },
  { date: "2026-04-30", dau: 2461, mau: 32837 },
  { date: "2026-05-07", dau: 2196, mau: 31893 },
  { date: "2026-05-14", dau: 2326, mau: 31401 },
  { date: "2026-05-21", dau: 2249, mau: 31162 },
  { date: "2026-05-28", dau: 2444, mau: 31308 },
  { date: "2026-06-04", dau: 2143, mau: 30694 },
  { date: "2026-06-11", dau: 2151, mau: 29938 },
  { date: "2026-06-18", dau: 1932, mau: 29009 },
  { date: "2026-06-25", dau: 1888, mau: 27504 },
  { date: "2026-07-02", dau: 1693, mau: 26270 },
  { date: "2026-07-09", dau: 1696, mau: 25177 },
  { date: "2026-07-16", dau: 1577, mau: 24024, milestone: "v1.0.3–v1.0.5" },
  { date: "2026-07-23", dau: 1485, mau: 22725, milestone: "v1.0.6" },
  { date: "2026-07-30", dau: 1542, mau: 21632 },
  { date: "2026-08-06", dau: 1627, mau: 21302 },
  { date: "2026-08-13", dau: 1824, mau: 21309 },
  { date: "2026-08-20", dau: 1773, mau: 21801 },
  { date: "2026-08-27", dau: 1899, mau: 22438 },
  { date: "2026-09-03", dau: 1797, mau: 22680 },
  { date: "2026-09-10", dau: 1852, mau: 22585 },
  { date: "2026-09-17", dau: 1812, mau: 22916 },
  { date: "2026-09-24", dau: 1951, mau: 22979 },
  { date: "2026-10-01", dau: 1946, mau: 23015 },
  { date: "2026-10-08", dau: 1869, mau: 23343 },
  { date: "2026-10-15", dau: 1971, mau: 23301 },
  { date: "2026-10-22", dau: 2252, mau: 23779 },
  { date: "2026-10-29", dau: 2404, mau: 24923 },
  { date: "2026-11-05", dau: 2566, mau: 26233 },
  { date: "2026-11-12", dau: 2809, mau: 27897 },
  { date: "2026-11-19", dau: 2993, mau: 29665, milestone: "v1.0.7" },
  { date: "2026-11-26", dau: 3910, mau: 32379, milestone: "chessground" },
  { date: "2026-12-03", dau: 4386, mau: 35920, milestone: "v1.0.8" },
  { date: "2026-12-10", dau: 5903, mau: 41092, milestone: "v1.0.9" },
  { date: "2026-12-17", dau: 7900, mau: 48658 },
  { date: "2026-12-24", dau: 9676, mau: 57219 },
];

export const CHESS_RETENTION_COMPARISON: RetentionComparison[] = [
  { label: "2-day", apr: 19.2, dec: 39.21, peak: 42.64, peakDate: "Dec 15" },
  { label: "3-day", apr: 12.41, dec: 28.25, peak: 35.17, peakDate: "Dec 10" },
  { label: "7-day", apr: 6.6, dec: 15.27, peak: 18.72, peakDate: "Dec 23" },
  { label: "14-day", apr: 4.24, dec: 9.08, peak: 13.33, peakDate: "Aug 31" },
  { label: "28-day", apr: 2.78, dec: 4.98, peak: 7.76, peakDate: "Nov 1" },
];

export const CHESS_ANNUAL_RATINGS: AnnualRating[] = [
  { year: "2023", avg: 3.72, count: 39 },
  { year: "2024", avg: 3.59, count: 254 },
  { year: "2025", avg: 3.59, count: 279 },
  { year: "2026", avg: 4.29, count: 638 },
];

export const CHESS_RATING_DISTRIBUTION = [
  { stars: 5, count: 728, pct: 60.2 },
  { stars: 4, count: 143, pct: 11.8 },
  { stars: 3, count: 95, pct: 7.9 },
  { stars: 2, count: 54, pct: 4.5 },
  { stars: 1, count: 190, pct: 15.7 },
] as const;
