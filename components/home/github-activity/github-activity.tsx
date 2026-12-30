"use client";

import { useEffect, useReducer, useRef } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import CountUp from "@/components/ui/count-up";
import { githubProfile } from "@/data/github-profile";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import type { GithubContributionData } from "@/types/github";
import { ContributionCanvas } from "./contribution-canvas";

type ActivityStatus = "idle" | "loading" | "ready" | "error";

interface ActivityState {
  status: ActivityStatus;
  data: GithubContributionData | null;
  replayKey: number;
  inView: boolean;
}

type ActivityAction =
  | { type: "START_LOADING" }
  | { type: "SET_DATA"; data: GithubContributionData }
  | { type: "SET_ERROR" }
  | { type: "ENTER_VIEW" }
  | { type: "REPLAY" };

const INITIAL_STATE: ActivityState = {
  status: "idle",
  data: null,
  replayKey: 0,
  inView: false,
};

function reducer(state: ActivityState, action: ActivityAction): ActivityState {
  switch (action.type) {
    case "START_LOADING":
      return { ...state, status: "loading" };
    case "SET_DATA":
      return { ...state, status: "ready", data: action.data };
    case "SET_ERROR":
      return { ...state, status: "error" };
    case "ENTER_VIEW":
      return state.inView ? state : { ...state, inView: true };
    case "REPLAY":
      return { ...state, inView: true, replayKey: state.replayKey + 1 };
    default:
      return state;
  }
}

export function GitHubActivity() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const sectionRef = useRef<HTMLElement>(null);

  const haptics = useMobileHaptics();

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    let controller: AbortController | null = null;

    const load = () => {
      if (controller) return;
      dispatch({ type: "START_LOADING" });

      controller = new AbortController();
      fetch("/api/github-contributions", { signal: controller.signal })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json() as Promise<GithubContributionData>;
        })
        .then((data) => {
          dispatch({ type: "SET_DATA", data });
        })
        .catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "AbortError") {
            return;
          }
          dispatch({ type: "SET_ERROR" });
        });
    };

    const fetchObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          fetchObserver.disconnect();
          load();
        }
      },
      { rootMargin: "300px" },
    );

    const viewObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          viewObserver.disconnect();
          dispatch({ type: "ENTER_VIEW" });
        }
      },
      { threshold: 0.25 },
    );

    fetchObserver.observe(node);
    viewObserver.observe(node);

    return () => {
      fetchObserver.disconnect();
      viewObserver.disconnect();
      controller?.abort();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="github-activity-heading"
      className="defer-offscreen-section mx-auto w-full max-w-6xl px-5 py-7 md:px-10 md:py-16"
    >
      <div className="w-full space-y-6">
        <div className="mb-4 flex flex-col gap-1.5 md:mb-8 md:gap-3 lg:flex-row lg:items-center lg:justify-between">
          <h2
            id="github-activity-heading"
            className="text-3xl font-bold tracking-tighter sm:text-4xl"
          >
            GitHub activity
          </h2>
          <p className="text-sm text-muted-foreground md:text-base">
            {state.data ? (
              <>
                <span className="inline-grid font-mono font-semibold text-[#1a7f37] dark:text-[#39d353] tabular-nums">
                  <span className="text-transparent col-start-1 row-start-1 select-none">
                    {state.data.totalContributions.toLocaleString("en-US")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="col-start-1 row-start-1 text-right"
                  >
                    <CountUp
                      key={state.replayKey}
                      to={state.data.totalContributions}
                      duration={1}
                      separator=","
                      replayOnHover
                    />
                  </span>
                </span>{" "}
                contributions in the past year.
              </>
            ) : (
              "Consistent commits and open-source work over the past year."
            )}
          </p>
        </div>

        {(state.status === "idle" || state.status === "loading") && (
          <div
            aria-hidden="true"
            className="w-full aspect-[4/1] md:aspect-[16/3.5] rounded-xl bg-muted/40 animate-pulse"
          />
        )}

        {state.status === "error" && (
          <div className="flex flex-col items-center justify-center gap-3 w-full py-12 text-center">
            <p className="text-sm text-muted-foreground">
              Live contribution data is temporarily unavailable.
            </p>
            <a
              href={githubProfile.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => haptics.trigger("light")}
              className="group inline-flex items-center gap-1.5 rounded-full bg-muted px-4 py-2 text-sm font-medium text-foreground hover:bg-muted/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary no-underline"
            >
              <span>View @{githubProfile.username} on GitHub</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        )}

        {state.status === "ready" && state.data && (
          <div className="space-y-3">
            <div className="w-full">
              <p className="mb-2 text-xs text-muted-foreground md:hidden">
                Last 28 weeks
              </p>
              <ContributionCanvas
                data={state.data}
                replayKey={state.replayKey}
                isInView={state.inView}
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-[auto_1fr_auto] items-center gap-x-4 text-muted-foreground">
              <p className="hidden text-center font-mono text-xs tabular-nums md:order-2 md:block">
                {state.data.currentStreak}d current streak ·{" "}
                {state.data.longestStreak}d longest · {state.data.activeDays}{" "}
                active days
              </p>

              <button
                type="button"
                aria-label="Replay animation"
                onClick={() => {
                  haptics.trigger("selection");
                  dispatch({ type: "REPLAY" });
                }}
                className="min-h-11 justify-self-start md:min-h-0 md:order-1 inline-flex items-center gap-1.5 rounded-full py-1 text-sm md:text-xs font-medium text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay</span>
              </button>

              <a
                href={state.data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => haptics.trigger("light")}
                className="min-h-11 justify-self-end md:min-h-0 md:order-3 group inline-flex items-center gap-1.5 rounded-md py-1 text-sm md:text-xs font-medium text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary no-underline"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
