import { NextResponse } from "next/server";
import { fetchGithubContributions } from "@/lib/github-contributions";

export const revalidate = 3600;

export async function GET() {
  try {
    const data = await fetchGithubContributions();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to load GitHub activity" },
      {
        status: 502,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  }
}
