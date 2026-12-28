import { flushSync } from "react-dom";

type ThemeMode = "light" | "dark";
type SetTheme = (theme: ThemeMode) => void;

interface ThemeTransitionRun {
  requested: ThemeMode;
  cancelled: boolean;
  transition?: ViewTransition;
  animation?: Animation;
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
  origin: string;
  endRadiusPct: number;
} {
  const width = window.innerWidth;
  const height = window.innerHeight;

  let x = width / 2;
  let y = height / 2;

  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }

  const endRadiusPx =
    Math.ceil(Math.hypot(Math.max(x, width - x), Math.max(y, height - y))) + 2;
  const reference = Math.hypot(width, height) / Math.SQRT2;
  const endRadiusPct = reference > 0 ? (endRadiusPx / reference) * 100 : 100;

  return {
    origin: `${(x / width) * 100}% ${(y / height) * 100}%`,
    endRadiusPct,
  };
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
  originEl: HTMLElement | null,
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

  const { origin, endRadiusPct } = computeCircleMetrics(originEl);
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  const rootBg = getComputedStyle(root).backgroundColor;
  const fromBg =
    bodyBg && bodyBg !== "rgba(0, 0, 0, 0)" ? bodyBg : rootBg || "transparent";

  root.style.setProperty(TRANSITION_FROM_VAR, fromBg);
  root.dataset[TRANSITION_ATTR] = "reveal";

  let committed = false;
  const apply = () => {
    if (run.cancelled) return;
    commit();
    committed = true;
  };

  try {
    run.transition = document.startViewTransition(apply);
    const updateDone = run.transition.updateCallbackDone.catch(() => {});
    const finished = run.transition.finished.catch(() => {});

    try {
      await run.transition.ready;
      if (!run.cancelled) {
        run.animation = root.animate(
          {
            clipPath: [
              `circle(0% at ${origin})`,
              `circle(${endRadiusPct}% at ${origin})`,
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
      run.transition.skipTransition();
    }

    await updateDone;
    await finished;

    if (!committed && !run.cancelled) {
      apply();
    }
  } catch {
    if (!committed && !run.cancelled) {
      apply();
    }
  } finally {
    run.animation?.cancel();
    run.animation = undefined;
    run.transition = undefined;
    if (activeRun === run) {
      clearTransitionState();
    }
  }
}

async function processQueue(
  run: ThemeTransitionRun,
  setTheme: SetTheme,
  originEl: HTMLElement | null,
): Promise<void> {
  try {
    while (!run.cancelled && run.requested !== getCurrentTheme()) {
      const target = run.requested;
      await runSingleTransition(run, target, setTheme, originEl);
      if (run.requested === target) break;
    }
  } finally {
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
    return activeRun.done;
  }

  const nextTheme: ThemeMode = getCurrentTheme() === "dark" ? "light" : "dark";
  const resolvedOrigin = findOriginElement(originEl);
  const run: ThemeTransitionRun = {
    requested: nextTheme,
    cancelled: false,
    done: Promise.resolve(),
  };

  activeRun = run;
  run.done = processQueue(run, setTheme, resolvedOrigin);
  return run.done;
}

export function cancelThemeTransition(): void {
  if (!activeRun) return;
  activeRun.cancelled = true;
  activeRun.transition?.skipTransition();
  activeRun.animation?.cancel();
  activeRun = undefined;
  if (typeof document !== "undefined") {
    clearTransitionState();
  }
}
