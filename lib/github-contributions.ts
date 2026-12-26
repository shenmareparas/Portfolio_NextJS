import { socials } from "@/data/socials";
import type {
  ContributionDay,
  ContributionLevel,
  ContributionWeek,
  GithubContributionData,
} from "@/types/github";

const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const FETCH_TIMEOUT_MS = 8000;
const REVALIDATE_SECONDS = 3600;

const GRAPHQL_QUERY = `
  query ContributionCalendar($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

interface GraphQLDay {
  date: string;
  contributionCount: number;
  contributionLevel:
    | "NONE"
    | "FIRST_QUARTILE"
    | "SECOND_QUARTILE"
    | "THIRD_QUARTILE"
    | "FOURTH_QUARTILE";
}

interface GraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: Array<{ contributionDays: GraphQLDay[] }>;
        };
      };
    };
  };
  errors?: Array<{ message: string }>;
}

const LEVEL_MAP: Record<GraphQLDay["contributionLevel"], ContributionLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export function getGithubProfileInfo(): {
  username: string;
  profileUrl: string;
} {
  const entry = socials.find((s) => s.name === "GitHub");
  const profileUrl = entry?.href ?? "https://github.com/shenmareparas";
  const fromHandle = entry?.handle?.replace(/^@/, "").trim();
  const fromUrl = profileUrl.split("/").filter(Boolean).pop();
  const username = fromHandle || fromUrl || "shenmareparas";
  return { username, profileUrl };
}

function clampLevel(raw: number): ContributionLevel {
  if (raw <= 0) return 0;
  if (raw === 1) return 1;
  if (raw === 2) return 2;
  if (raw === 3) return 3;
  return 4;
}

function groupIntoWeeks(sortedDays: ContributionDay[]): ContributionWeek[] {
  const weeks: ContributionWeek[] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of sortedDays) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weekday === 0 && currentWeek.length > 0) {
      weeks.push({ days: currentWeek });
      currentWeek = [];
    }
    currentWeek.push(day);
  }

  if (currentWeek.length > 0) {
    weeks.push({ days: currentWeek });
  }

  return weeks;
}

function computeStreaks(sortedDays: ContributionDay[]): {
  currentStreak: number;
  longestStreak: number;
} {
  let longestStreak = 0;
  let running = 0;

  for (const day of sortedDays) {
    if (day.count > 0) {
      running += 1;
      if (running > longestStreak) {
        longestStreak = running;
      }
    } else {
      running = 0;
    }
  }

  // Allow today to have 0 commits without breaking an active streak from yesterday
  let idx = sortedDays.length - 1;
  if (idx >= 0 && sortedDays[idx].count === 0) {
    idx -= 1;
  }

  let currentStreak = 0;
  while (idx >= 0 && sortedDays[idx].count > 0) {
    currentStreak += 1;
    idx -= 1;
  }

  return { currentStreak, longestStreak };
}

function buildSummary(
  weeks: ContributionWeek[],
  username: string,
  profileUrl: string,
  source: "graphql" | "public",
  reportedTotal?: number,
): GithubContributionData {
  const allDays = weeks
    .flatMap((week) => week.days)
    .sort((a, b) => a.date.localeCompare(b.date));

  const computedTotal = allDays.reduce((sum, day) => sum + day.count, 0);
  const activeDays = allDays.filter((day) => day.count > 0).length;
  const { currentStreak, longestStreak } = computeStreaks(allDays);
  const weeklyTotals = weeks.map((week) =>
    week.days.reduce((sum, day) => sum + day.count, 0),
  );

  return {
    username,
    profileUrl,
    totalContributions: reportedTotal ?? computedTotal,
    currentStreak,
    longestStreak,
    activeDays,
    weeks,
    weeklyTotals,
    source,
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchViaGraphQL(
  username: string,
  profileUrl: string,
  token: string,
): Promise<GithubContributionData> {
  const response = await fetch(GITHUB_GRAPHQL_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: GRAPHQL_QUERY,
      variables: { login: username },
    }),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL returned ${response.status}`);
  }

  const json = (await response.json()) as GraphQLResponse;
  const calendar =
    json.data?.user?.contributionsCollection?.contributionCalendar;

  if (!calendar || json.errors?.length) {
    throw new Error(
      json.errors?.[0]?.message ?? "Invalid GraphQL contribution response",
    );
  }

  const weeks: ContributionWeek[] = calendar.weeks.map((week) => ({
    days: week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: LEVEL_MAP[day.contributionLevel] ?? 0,
    })),
  }));

  return buildSummary(
    weeks,
    username,
    profileUrl,
    "graphql",
    calendar.totalContributions,
  );
}

function parseTooltipCounts(html: string): Map<string, number> {
  const counts = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;

  let match: RegExpExecArray | null;
  while ((match = tooltipRegex.exec(html)) !== null) {
    const id = match[1];
    const text = match[2].replace(/<[^>]+>/g, "").trim();
    if (/^No contributions/i.test(text)) {
      counts.set(id, 0);
      continue;
    }
    const numMatch = text.match(/^([\d,]+)\s+contribution/i);
    if (numMatch) {
      counts.set(id, Number.parseInt(numMatch[1].replace(/,/g, ""), 10));
    }
  }

  return counts;
}

function parseAttribute(tag: string, name: string): string | null {
  const regex = new RegExp(`${name}="([^"]+)"`);
  const match = regex.exec(tag);
  return match ? match[1] : null;
}

async function fetchViaPublicHtml(
  username: string,
  profileUrl: string,
): Promise<GithubContributionData> {
  const url = `https://github.com/users/${encodeURIComponent(username)}/contributions`;
  const response = await fetch(url, {
    headers: {
      "User-Agent": "portfolio-github-contributions",
      Accept: "text/html",
    },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`GitHub public contributions returned ${response.status}`);
  }

  const html = await response.text();
  const tooltipCounts = parseTooltipCounts(html);
  const days: ContributionDay[] = [];
  const tdRegex = /<td[^>]*data-date="\d{4}-\d{2}-\d{2}"[^>]*>/g;

  let match: RegExpExecArray | null;
  while ((match = tdRegex.exec(html)) !== null) {
    const tag = match[0];
    const date = parseAttribute(tag, "data-date");
    const levelRaw = parseAttribute(tag, "data-level");
    const id = parseAttribute(tag, "id");
    if (!date) continue;

    const level = clampLevel(levelRaw ? Number.parseInt(levelRaw, 10) : 0);
    const parsedCount = id ? tooltipCounts.get(id) : undefined;
    const count = parsedCount ?? (level > 0 ? level : 0);

    days.push({ date, count, level });
  }

  if (days.length === 0) {
    throw new Error("No contribution cells found in GitHub response");
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  const weeks = groupIntoWeeks(days);

  return buildSummary(weeks, username, profileUrl, "public");
}

export async function fetchGithubContributions(): Promise<GithubContributionData> {
  const { username, profileUrl } = getGithubProfileInfo();
  const token = process.env.GITHUB_TOKEN?.trim();

  if (token) {
    try {
      return await fetchViaGraphQL(username, profileUrl, token);
    } catch {
      // Fall back to public calendar scraping if token is invalid or rate-limited
    }
  }

  return fetchViaPublicHtml(username, profileUrl);
}
