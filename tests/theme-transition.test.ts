import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { afterEach, describe, test } from "node:test";
import { toggleThemeWithTransition } from "@/lib/theme-transition";

const originalWindow = globalThis.window;
const originalDocument = globalThis.document;
const originalGetComputedStyle = globalThis.getComputedStyle;

afterEach(() => {
  Object.defineProperty(globalThis, "window", {
    value: originalWindow,
    configurable: true,
    writable: true,
  });
  Object.defineProperty(globalThis, "document", {
    value: originalDocument,
    configurable: true,
    writable: true,
  });
  Object.defineProperty(globalThis, "getComputedStyle", {
    value: originalGetComputedStyle,
    configurable: true,
    writable: true,
  });
});

function createDeferred<T = void>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((res) => {
    resolve = res;
  });
  return { promise, resolve };
}

describe("toggleThemeWithTransition", () => {
  test("rapid tap immediately skips the in-flight transition and switches to the latest target", async () => {
    const classSet = new Set<string>(["light"]);
    const dataset: Record<string, string> = {};
    const styleProps = new Map<string, string>();
    const appliedThemes: string[] = [];

    let skipCalls = 0;
    let cancelCalls = 0;
    const transitions: Array<{
      finished: ReturnType<typeof createDeferred<void>>;
      ready: ReturnType<typeof createDeferred<void>>;
      updateDone: ReturnType<typeof createDeferred<void>>;
    }> = [];

    const mockRoot = {
      classList: {
        contains: (name: string) => classSet.has(name),
        add: (...names: string[]) => names.forEach((n) => classSet.add(n)),
        remove: (...names: string[]) =>
          names.forEach((n) => classSet.delete(n)),
      },
      dataset,
      style: {
        colorScheme: "light",
        setProperty: (k: string, v: string) => styleProps.set(k, v),
        removeProperty: (k: string) => styleProps.delete(k),
      },
      animate: () => ({
        cancel: () => {
          cancelCalls += 1;
        },
      }),
    };

    Object.defineProperty(globalThis, "window", {
      value: {
        innerWidth: 390,
        innerHeight: 844,
        matchMedia: () => ({ matches: false }),
      },
      configurable: true,
      writable: true,
    });

    Object.defineProperty(globalThis, "getComputedStyle", {
      value: () => ({ backgroundColor: "rgb(255, 255, 255)" }),
      configurable: true,
      writable: true,
    });

    Object.defineProperty(globalThis, "document", {
      value: {
        documentElement: mockRoot,
        body: {},
        querySelectorAll: () => [],
        startViewTransition: (cb: () => void) => {
          const entry = {
            finished: createDeferred(),
            ready: createDeferred(),
            updateDone: createDeferred(),
          };
          transitions.push(entry);
          // Commit synchronously like Chromium/WebKit before ready resolves
          cb();
          entry.updateDone.resolve();
          entry.ready.resolve();
          return {
            ready: entry.ready.promise,
            updateCallbackDone: entry.updateDone.promise,
            finished: entry.finished.promise,
            skipTransition: () => {
              skipCalls += 1;
              entry.finished.resolve();
            },
          };
        },
      },
      configurable: true,
      writable: true,
    });

    const setTheme = (theme: "light" | "dark") => {
      appliedThemes.push(theme);
    };

    // First tap: light -> dark
    const runPromise = toggleThemeWithTransition(setTheme);
    await Promise.resolve();
    await Promise.resolve();
    assert.equal(transitions.length, 1);
    assert.equal(classSet.has("dark"), true);

    // Second rapid tap mid-animation: must skip the first animation immediately
    void toggleThemeWithTransition(setTheme);
    assert.equal(skipCalls, 1);
    assert.equal(cancelCalls, 1);

    // Flush microtasks for the reverse transition to begin and complete it
    for (let i = 0; i < 6; i += 1) {
      await Promise.resolve();
    }
    assert.equal(transitions.length, 2);
    transitions[1].finished.resolve();

    await runPromise;
    assert.deepEqual(appliedThemes, ["dark", "light"]);
    assert.equal(classSet.has("light"), true);
    assert.equal(dataset.themeTransition, undefined);
  });

  test("ThemeSwitcher disables double-tap zoom delay with touch-manipulation", () => {
    const source = readFileSync("components/ui/theme-switcher.tsx", "utf8");
    assert.match(source, /\btouch-manipulation\b/);
  });

  test("uses exact pixel clip-path origin from the tapped button center", async () => {
    const classSet = new Set<string>(["light"]);
    const dataset: Record<string, string> = {};
    let capturedKeyframes: PropertyIndexedKeyframes | undefined;

    const mockRoot = {
      classList: {
        contains: (name: string) => classSet.has(name),
        add: (...names: string[]) => names.forEach((n) => classSet.add(n)),
        remove: (...names: string[]) =>
          names.forEach((n) => classSet.delete(n)),
      },
      dataset,
      style: {
        colorScheme: "light",
        setProperty: () => {},
        removeProperty: () => {},
      },
      animate: (keyframes: PropertyIndexedKeyframes) => {
        capturedKeyframes = keyframes;
        return { cancel: () => {} };
      },
    };

    Object.defineProperty(globalThis, "window", {
      value: {
        innerWidth: 390,
        innerHeight: 844,
        visualViewport: { offsetLeft: 0, offsetTop: 12 },
        matchMedia: () => ({ matches: false }),
      },
      configurable: true,
      writable: true,
    });

    Object.defineProperty(globalThis, "getComputedStyle", {
      value: () => ({ backgroundColor: "rgb(255, 255, 255)" }),
      configurable: true,
      writable: true,
    });

    Object.defineProperty(globalThis, "document", {
      value: {
        documentElement: mockRoot,
        body: {},
        querySelectorAll: () => [],
        startViewTransition: (cb: () => void) => {
          cb();
          return {
            ready: Promise.resolve(),
            updateCallbackDone: Promise.resolve(),
            finished: Promise.resolve(),
            skipTransition: () => {},
          };
        },
      },
      configurable: true,
      writable: true,
    });

    const mockButton = {
      getBoundingClientRect: () => ({
        left: 300,
        top: 24,
        width: 36,
        height: 36,
      }),
    } as HTMLElement;

    await toggleThemeWithTransition(() => {}, mockButton);
    const clipPath = capturedKeyframes?.clipPath as string[];
    // center x = 300 + 18 = 318, center y = 24 + 18 + 12 (visualViewport offsetTop) = 54
    assert.equal(clipPath[0], "circle(0px at 318px 54px)");
    assert.match(clipPath[1], /^circle\(\d+px at 318px 54px\)$/);
  });
});
