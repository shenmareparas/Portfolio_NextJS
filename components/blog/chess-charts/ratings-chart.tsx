import {
  CHESS_ANNUAL_RATINGS,
  CHESS_RATING_DISTRIBUTION,
} from "@/data/chess-analytics";

const MIN_RATING = 2.5;
const MAX_RATING = 5.0;
const OFFICIAL_PLAY_RATING = 4.558;

const STAR_BAR_CLASSES = new Map<number, string>([
  [5, "bg-[#227A51] dark:bg-[#2EA66E]"],
  [4, "bg-[#227A51]/65 dark:bg-[#2EA66E]/65"],
  [3, "bg-foreground/30"],
  [2, "bg-foreground/45"],
  [1, "bg-foreground/70"],
]);

function toPct(val: number): number {
  return ((val - MIN_RATING) / (MAX_RATING - MIN_RATING)) * 100;
}

export function RatingsChart() {
  const refPct = toPct(OFFICIAL_PLAY_RATING);

  return (
    <figure className="my-2 border-y border-border/60 py-6">
      <figcaption className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Annual average rating (unweighted)
          </p>
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-foreground">
              4.558★
            </span>
            <span className="text-xs text-muted-foreground">
              official recent-weighted Play score
            </span>
          </div>
        </div>
        <div className="sm:text-right tabular-nums">
          <p className="text-sm font-semibold text-[#227A51] dark:text-[#2EA66E]">
            4.49★ in Nov–Dec
          </p>
          <p className="text-[11px] text-muted-foreground">335 new ratings</p>
        </div>
      </figcaption>

      <div className="relative mt-6 space-y-3.5">
        <div
          className="pointer-events-none absolute inset-y-0 left-12 right-20 hidden sm:block"
          aria-hidden="true"
        >
          <div
            className="absolute inset-y-0 border-l border-dashed border-[#227A51]/60 dark:border-[#2EA66E]/60"
            style={{ left: `${refPct}%` }}
          />
        </div>

        {CHESS_ANNUAL_RATINGS.map((row) => {
          const widthPct = toPct(row.avg);
          const isCurrent = row.year === "2026";
          return (
            <div
              key={row.year}
              className="grid grid-cols-[2.5rem_1fr_4.5rem] items-center gap-3 sm:gap-4"
            >
              <span className="text-sm font-medium tabular-nums text-foreground">
                {row.year}
              </span>
              <div className="relative h-7 rounded-md bg-muted/60 overflow-hidden">
                <div
                  className={[
                    "h-full rounded-md transition-opacity",
                    isCurrent
                      ? "bg-[#227A51] dark:bg-[#2EA66E]"
                      : "bg-foreground/20 dark:bg-foreground/25",
                  ].join(" ")}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
              <div className="text-right tabular-nums">
                <p className="text-sm font-semibold text-foreground">
                  {row.avg.toFixed(2)}★
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {row.count} ratings
                </p>
              </div>
            </div>
          );
        })}

        <div className="hidden sm:flex pl-12 pr-20 pt-1 text-[11px] tabular-nums text-muted-foreground justify-between">
          <span>2.5★</span>
          <span>3.5★</span>
          <span className="text-[#227A51] dark:text-[#2EA66E] font-medium">
            4.56★ Play score
          </span>
          <span>5.0★</span>
        </div>
      </div>

      <div className="mt-6 border-t border-border/50 pt-5">
        <p className="mb-2.5 text-xs font-medium text-muted-foreground">
          Lifetime rating breakdown (1,210 daily distribution entries)
        </p>
        <div
          className="flex h-2.5 w-full overflow-hidden rounded-full gap-0.5"
          role="img"
          aria-label="Lifetime rating distribution: 5 stars 60.2%, 4 stars 11.8%, 3 stars 7.9%, 2 stars 4.5%, 1 star 15.7%."
        >
          {CHESS_RATING_DISTRIBUTION.map((seg) => (
            <div
              key={seg.stars}
              className={STAR_BAR_CLASSES.get(seg.stars)}
              style={{ width: `${seg.pct}%` }}
            />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] tabular-nums text-muted-foreground sm:gap-x-4">
          {CHESS_RATING_DISTRIBUTION.map((seg) => (
            <span key={seg.stars} className="inline-flex items-center gap-1.5">
              <span
                className={`h-2 w-2 rounded-[2px] ${STAR_BAR_CLASSES.get(seg.stars)}`}
                aria-hidden="true"
              />
              <span className="font-medium text-foreground">{seg.stars}★</span>
              <span>
                {seg.pct}% ({seg.count})
              </span>
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}
