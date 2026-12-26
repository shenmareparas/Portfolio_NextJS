export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string; // YYYY-MM-DD
  count: number;
  level: ContributionLevel;
}

export interface ContributionWeek {
  days: ContributionDay[];
}

export interface GithubContributionData {
  username: string;
  profileUrl: string;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  activeDays: number;
  weeks: ContributionWeek[];
  weeklyTotals: number[];
  source: "graphql" | "public";
  fetchedAt: string;
}
