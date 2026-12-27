import { CHESS_RETENTION_COMPARISON } from "@/data/chess-analytics";

const MAX_PCT = 45;

export function RetentionChart() {
  return (
    <figure className="my-2 border-y border-border/60 py-6">
      <figcaption className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between pb-4 border-b border-border/40">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Daily user retention shift
          </p>
          <p className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
            April 2026 vs. December 2026
          </p>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full border border-muted-foreground/60 bg-background"
              aria-hidden="true"
            />
            Apr mean
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#227A51] dark:bg-[#2EA66E]"
              aria-hidden="true"
            />
            Dec mean
          </span>
        </div>
      </figcaption>

      <div className="divide-y divide-border/40 pt-1 sm:pt-2">
        {CHESS_RETENTION_COMPARISON.map((row) => {
          const aprLeft = (row.apr / MAX_PCT) * 100;
          const decLeft = (row.dec / MAX_PCT) * 100;
          const mult = (row.dec / row.apr).toFixed(1);
          const diff = (row.dec - row.apr).toFixed(1);

          return (
            <div
              key={row.label}
              className="flex flex-col gap-2 py-3.5 sm:grid sm:grid-cols-[4.5rem_1fr_9rem] sm:items-center sm:gap-5 sm:py-4"
            >
              <div className="flex items-baseline justify-between sm:block">
                <div>
                  <span className="text-sm font-medium text-foreground">
                    {row.label}
                  </span>
                  <span className="ml-2 text-[11px] tabular-nums text-muted-foreground sm:ml-0 sm:block">
                    peak {row.peak.toFixed(1)}%
                  </span>
                </div>
                <div className="text-right tabular-nums sm:hidden">
                  <span className="text-sm font-semibold text-foreground">
                    {row.apr.toFixed(1)}% → {row.dec.toFixed(1)}%
                  </span>
                  <span className="ml-2 text-[11px] font-medium text-[#227A51] dark:text-[#2EA66E]">
                    {mult}×
                  </span>
                </div>
              </div>

              <div className="relative flex h-5 sm:h-6 items-center">
                <div className="h-1.5 w-full rounded-full bg-muted" />
                <div
                  className="absolute h-1.5 rounded-full bg-[#227A51] dark:bg-[#2EA66E]"
                  style={{
                    left: `${aprLeft}%`,
                    width: `${Math.max(1, decLeft - aprLeft)}%`,
                  }}
                />
                <span
                  className="absolute h-3 w-3 -translate-x-1/2 rounded-full border-2 border-muted-foreground bg-background"
                  style={{ left: `${aprLeft}%` }}
                  aria-hidden="true"
                />
                <span
                  className="absolute h-3 w-3 -translate-x-1/2 rounded-full bg-[#227A51] dark:bg-[#2EA66E] ring-2 ring-background"
                  style={{ left: `${decLeft}%` }}
                  aria-hidden="true"
                />
              </div>

              <div className="hidden text-right tabular-nums sm:block">
                <p className="text-sm font-semibold text-foreground">
                  {row.apr.toFixed(1)}% → {row.dec.toFixed(1)}%
                </p>
                <p className="text-[11px] font-medium text-[#227A51] dark:text-[#2EA66E]">
                  +{diff} pp · {mult}×
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="pt-3 text-[11px] text-muted-foreground">
        Play Console retention series begins Apr 2, 2026 (Apr 28 for 28-day).
      </p>
    </figure>
  );
}
