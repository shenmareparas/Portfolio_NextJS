import type { BlogChartId } from "@/types/blog";
import { AcquisitionsChart } from "./acquisitions-chart";
import { ActiveUsersChart } from "./active-users-chart";
import { RatingsChart } from "./ratings-chart";
import { RetentionChart } from "./retention-chart";

interface ChessAnalyticsChartProps {
  id: BlogChartId;
}

export function ChessAnalyticsChart({ id }: ChessAnalyticsChartProps) {
  switch (id) {
    case "chess-acquisitions":
      return <AcquisitionsChart />;
    case "chess-active-users":
      return <ActiveUsersChart />;
    case "chess-retention":
      return <RetentionChart />;
    case "chess-ratings":
      return <RatingsChart />;
  }
}
