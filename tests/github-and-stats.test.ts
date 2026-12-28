import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import { GET as getGithubContributions } from "@/app/api/github-contributions/route";
import {
  clamp01,
  easeOutBack,
  easeOutCubic,
  formatDayTooltip,
  getWeekdayRow,
} from "@/components/home/github-activity/stats";
import { fetchGithubContributions } from "@/lib/github-contributions";

const originalFetch = globalThis.fetch;
const originalToken = process.env.GITHUB_TOKEN;

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalToken === undefined) {
    delete process.env.GITHUB_TOKEN;
  } else {
    process.env.GITHUB_TOKEN = originalToken;
  }
});

describe("github-activity stats helpers", () => {
  test("formats tooltip copy for 0, 1, and plural contribution counts", () => {
    assert.equal(
      formatDayTooltip({ date: "2026-01-01", count: 0, level: 0 }),
      "No contributions on Jan 1, 2026",
    );
    assert.equal(
      formatDayTooltip({ date: "2026-01-02", count: 1, level: 1 }),
      "1 contribution on Jan 2, 2026",
    );
    assert.equal(
      formatDayTooltip({ date: "2026-01-03", count: 1234, level: 4 }),
      "1,234 contributions on Jan 3, 2026",
    );
  });

  test("clamps and eases animation curves cleanly", () => {
    assert.equal(clamp01(-0.5), 0);
    assert.equal(clamp01(0.5), 0.5);
    assert.equal(clamp01(2), 1);

    assert.equal(easeOutCubic(-1), 0);
    assert.equal(easeOutCubic(0), 0);
    assert.equal(easeOutCubic(1), 1);
    assert.equal(easeOutCubic(2), 1);
    assert.ok(easeOutCubic(0.5) > 0.5);

    assert.ok(Math.abs(easeOutBack(0)) < 1e-12);
    assert.equal(easeOutBack(1), 1);
    assert.ok(easeOutBack(0.7) > 1);
  });

  test("computes UTC weekday rows independently of local timezone", () => {
    // 2026-01-04 is Sunday, 2026-01-10 is Saturday
    assert.equal(getWeekdayRow("2026-01-04"), 0);
    assert.equal(getWeekdayRow("2026-01-10"), 6);
  });
});

describe("fetchGithubContributions", () => {
  test("uses GraphQL when GITHUB_TOKEN is set and keeps streak active when today is 0", async () => {
    process.env.GITHUB_TOKEN = "test-token";
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({
          data: {
            user: {
              contributionsCollection: {
                contributionCalendar: {
                  totalContributions: 10,
                  weeks: [
                    {
                      contributionDays: [
                        {
                          date: "2026-01-04",
                          contributionCount: 2,
                          contributionLevel: "FIRST_QUARTILE",
                        },
                        {
                          date: "2026-01-05",
                          contributionCount: 0,
                          contributionLevel: "NONE",
                        },
                        {
                          date: "2026-01-06",
                          contributionCount: 3,
                          contributionLevel: "SECOND_QUARTILE",
                        },
                        {
                          date: "2026-01-07",
                          contributionCount: 5,
                          contributionLevel: "FOURTH_QUARTILE",
                        },
                        {
                          date: "2026-01-08",
                          contributionCount: 0,
                          contributionLevel: "NONE",
                        },
                      ],
                    },
                  ],
                },
              },
            },
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );

    const data = await fetchGithubContributions();
    assert.equal(data.source, "graphql");
    assert.equal(data.totalContributions, 10);
    assert.equal(data.activeDays, 3);
    assert.equal(data.currentStreak, 2);
    assert.equal(data.longestStreak, 2);
    assert.deepEqual(data.weeklyTotals, [10]);
  });

  test("falls back to public HTML parsing when GraphQL fails", async () => {
    process.env.GITHUB_TOKEN = "bad-token";
    let calls = 0;
    const html = `
      <table>
        <tr>
          <td id="c1" data-date="2026-01-03" data-level="2"></td>
          <td id="c2" data-date="2026-01-04" data-level="0"></td>
          <td id="c3" data-date="2026-01-05" data-level="4"></td>
        </tr>
      </table>
      <tool-tip for="c1">1 contribution on January 3.</tool-tip>
      <tool-tip for="c2">No contributions on January 4.</tool-tip>
      <tool-tip for="c3">1,200 contributions on January 5.</tool-tip>
    `;

    globalThis.fetch = async (input) => {
      calls += 1;
      const url = typeof input === "string" ? input : input.toString();
      if (url.includes("graphql")) {
        return new Response("unauthorized", { status: 401 });
      }
      return new Response(html, { status: 200 });
    };

    const data = await fetchGithubContributions();
    assert.equal(calls, 2);
    assert.equal(data.source, "public");
    assert.equal(data.totalContributions, 1201);
    assert.equal(data.activeDays, 2);
    assert.equal(data.currentStreak, 1);
    assert.equal(data.longestStreak, 1);
    // 2026-01-03 is Saturday, 2026-01-04 is Sunday -> split into 2 weeks
    assert.equal(data.weeks.length, 2);
    assert.deepEqual(data.weeklyTotals, [1, 1200]);
  });

  test("route handler returns 200 with cache headers on success and 502 on failure", async () => {
    delete process.env.GITHUB_TOKEN;
    globalThis.fetch = async () =>
      new Response(
        `<td id="d1" data-date="2026-01-04" data-level="1"></td><tool-tip for="d1">3 contributions on Jan 4</tool-tip>`,
        { status: 200 },
      );

    const ok = await getGithubContributions();
    assert.equal(ok.status, 200);
    assert.match(ok.headers.get("Cache-Control") ?? "", /s-maxage=3600/);
    const body = (await ok.json()) as { totalContributions: number };
    assert.equal(body.totalContributions, 3);

    globalThis.fetch = async () => new Response("error", { status: 500 });
    const fail = await getGithubContributions();
    assert.equal(fail.status, 502);
    assert.match(fail.headers.get("Cache-Control") ?? "", /s-maxage=60/);
  });
});
