import { flushSync } from "react-dom";

type ThemeMode = "light" | "dark";
type SetTheme = (theme: ThemeMode) => void;

interface ThemeTransitionRun {
  requested: ThemeMode;
  originEl: HTMLElement | null;
  cancelCurrent: (() => void) | null;
  done: Promise<void>;
}

const TRANSITION_DURATION_MS = 480;
const TRANSITION_EASING = "cubic-bezier(0.4, 0, 0.2, 1)";
const TRANSITION_ATTR = "themeTransition";
const TRANSITION_FROM_VAR = "--theme-transition-from";

let activeRun: ThemeTransitionRun | undefined;

function getCurrentTheme(): ThemeMode {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyThemeDom(nextTheme: ThemeMode): void {
  const root = document.documentElement;
  const isDark = nextTheme === "dark";
  if (root.classList.contains("dark") !== isDark) {
    root.classList.remove("light", "dark");
    root.classList.add(nextTheme);
  }
  root.style.colorScheme = nextTheme;
}

function findOriginElement(originEl?: HTMLElement | null): HTMLElement | null {
  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return originEl;
    }
  }

  const candidates = document.querySelectorAll<HTMLElement>(
    "[data-theme-toggle]",
  );
  for (const candidate of candidates) {
    const rect = candidate.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return candidate;
    }
  }

  return null;
}

function computeCircleMetrics(originEl: HTMLElement | null): {
  x: number;
  y: number;
  endRadiusPx: number;
} {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const offsetX = window.visualViewport?.offsetLeft ?? 0;
  const offsetY = window.visualViewport?.offsetTop ?? 0;

  let x = width / 2;
  let y = height / 2;

  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    x = Math.round(rect.left + rect.width / 2 + offsetX);
    y = Math.round(rect.top + rect.height / 2 + offsetY);
  }

  const endRadiusPx =
    Math.ceil(Math.hypot(Math.max(x, width - x), Math.max(y, height - y))) + 2;

  return { x, y, endRadiusPx };
}

function clearTransitionState(): void {
  const root = document.documentElement;
  delete root.dataset[TRANSITION_ATTR];
  root.style.removeProperty(TRANSITION_FROM_VAR);
}

async function runSingleTransition(
  run: ThemeTransitionRun,
  nextTheme: ThemeMode,
  setTheme: SetTheme,
): Promise<void> {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const commit = () => {
    flushSync(() => {
      setTheme(nextTheme);
    });
    applyThemeDom(nextTheme);
  };

  if (
    reducedMotion ||
    typeof document.startViewTransition !== "function" ||
    typeof root.animate !== "function"
  ) {
    commit();
    return;
  }

  const { x, y, endRadiusPx } = computeCircleMetrics(run.originEl);
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  const rootBg = getComputedStyle(root).backgroundColor;
  const fromBg =
    bodyBg && bodyBg !== "rgba(0, 0, 0, 0)" ? bodyBg : rootBg || "transparent";

  root.style.setProperty(TRANSITION_FROM_VAR, fromBg);
  root.dataset[TRANSITION_ATTR] = "reveal";

  let committed = false;
  let skipped = false;
  const apply = () => {
    // If a newer tap already flipped the target back before this frame committed,
    // skip the stale DOM update to avoid a one-frame flash.
    if (skipped && run.requested !== nextTheme) {
      return;
    }
    commit();
    committed = true;
  };

  let animation: Animation | undefined;
  let transition: ViewTransition | undefined;

  run.cancelCurrent = () => {
    skipped = true;
    animation?.cancel();
    try {
      transition?.skipTransition();
    } catch {
      // Ignore if the browser already finished or skipped the transition
    }
  };

  try {
    transition = document.startViewTransition(apply);
    const updateDone = transition.updateCallbackDone.catch(() => {});
    const finished = transition.finished.catch(() => {});

    try {
      await transition.ready;
      if (skipped) {
        transition.skipTransition();
      } else {
        animation = root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadiusPx}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: TRANSITION_DURATION_MS,
            easing: TRANSITION_EASING,
            fill: "forwards",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      }
    } catch {
      transition.skipTransition();
    }

    await updateDone;
    await finished;

    if (!committed && run.requested === nextTheme) {
      apply();
    }
  } catch {
    if (!committed && run.requested === nextTheme) {
      apply();
    }
  } finally {
    run.cancelCurrent = null;
    animation?.cancel();
    clearTransitionState();
  }
}

async function processQueue(
  run: ThemeTransitionRun,
  setTheme: SetTheme,
): Promise<void> {
  try {
    while (run.requested !== getCurrentTheme()) {
      const target = run.requested;
      await runSingleTransition(run, target, setTheme);
      if (run.requested === target) break;
    }
  } finally {
    run.cancelCurrent = null;
    if (activeRun === run) {
      activeRun = undefined;
    }
  }
}

export function toggleThemeWithTransition(
  setTheme: SetTheme,
  originEl?: HTMLElement | null,
): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  if (activeRun) {
    activeRun.requested = activeRun.requested === "dark" ? "light" : "dark";
    const nextOrigin = findOriginElement(originEl);
    if (nextOrigin) {
      activeRun.originEl = nextOrigin;
    }
    // Interrupt the in-flight animation immediately so rapid taps respond
    // without waiting for the full 480ms reveal to finish.
    activeRun.cancelCurrent?.();
    return activeRun.done;
  }

  const nextTheme: ThemeMode = getCurrentTheme() === "dark" ? "light" : "dark";
  const resolvedOrigin = findOriginElement(originEl);
  const run: ThemeTransitionRun = {
    requested: nextTheme,
    originEl: resolvedOrigin,
    cancelCurrent: null,
    done: Promise.resolve(),
  };

  activeRun = run;
  run.done = processQueue(run, setTheme);
  return run.done;
}
