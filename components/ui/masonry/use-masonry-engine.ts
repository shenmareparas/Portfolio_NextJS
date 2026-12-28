import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type RefObject,
} from "react";
import {
  clamp,
  DIRECTIONS,
  keyOf,
  layoutOf,
  needsMeasure,
  prefersReducedMotion,
  scrollerOf,
  useIsoLayoutEffect,
} from "./layout";
import type {
  EngineState,
  MasonryGhost,
  MasonryItem,
  MasonryLayout,
  MasonryPreviousEntry,
  MasonrySettings,
  MasonrySpring,
} from "./types";

interface UseMasonryEngineArgs {
  rootRef: RefObject<HTMLElement | null>;
  nodesRef: MutableRefObject<Map<string, HTMLElement>>;
  springsRef: MutableRefObject<Map<string, MasonrySpring>>;
  loadedRef: MutableRefObject<Set<string>>;
  waitingRef: MutableRefObject<Set<string>>;
  pendingRef: MutableRefObject<Set<string>>;
  settingsRef: MutableRefObject<MasonrySettings>;
  items: MasonryItem[];
  ordered: MasonryItem[];
  itemsKey: string;
  columns: "auto" | number;
  columnWidth: number;
  gap: number;
  revealOnScroll: boolean;
  parallax: number;
  stacked?: boolean;
}

export function useMasonryEngine({
  rootRef,
  nodesRef,
  springsRef,
  loadedRef,
  waitingRef,
  pendingRef,
  settingsRef,
  items,
  ordered,
  itemsKey,
  columns,
  columnWidth,
  gap,
  revealOnScroll,
  parallax,
  stacked = false,
}: UseMasonryEngineArgs) {
  const engineRef = useRef<EngineState>({ raf: 0, last: 0, flush: 0 });
  const ghostsRef = useRef<Map<string, HTMLElement>>(new Map());
  const previousRef = useRef<Map<string, MasonryPreviousEntry>>(new Map());
  const itemsRef = useRef<MasonryItem[]>(items);

  const [width, setWidth] = useState(0);
  const [measured, setMeasured] = useState<Record<string, number>>({});
  const [measureTimedOut, setMeasureTimedOut] = useState(false);
  const [ghosts, setGhosts] = useState<MasonryGhost[]>([]);

  const measuredRef = useRef<Record<string, number>>(measured);

  useIsoLayoutEffect(() => {
    itemsRef.current = items;
    measuredRef.current = measured;
  }, [items, measured]);

  const ready =
    measureTimedOut ||
    items.every(
      (item) => !needsMeasure(item) || Boolean(measured[keyOf(item)]),
    );

  const layout = useMemo<MasonryLayout | null>(
    () =>
      width && ready
        ? layoutOf(ordered, width, columns, columnWidth, gap, measured)
        : null,
    [ordered, width, ready, columns, columnWidth, gap, measured],
  );

  const paint = useCallback(
    (id: string, spring: MasonrySpring) => {
      const node = nodesRef.current.get(id);
      if (!node) return;
      node.style.transform = `translate3d(${spring.x}px, ${spring.y}px, 0) scale(${spring.s})`;
      if (spring.reveal < 1) {
        const eased = 1 - Math.pow(1 - Math.max(0, spring.reveal), 3);
        node.style.opacity = String(eased);
        node.style.filter = spring.blur
          ? `blur(${((1 - eased) * 12).toFixed(2)}px)`
          : "";
      } else if (node.style.opacity !== "") {
        node.style.opacity = "";
        node.style.filter = "";
      }
    },
    [nodesRef],
  );

  const kickRef = useRef<() => void>(() => {});

  const kick = useCallback(() => {
    const state = engineRef.current;
    if (state.raf || typeof window === "undefined") return;
    state.last = performance.now();

    const frame = (now: number) => {
      state.raf = 0;
      const s = settingsRef.current;
      const elapsed = clamp((now - state.last) / 1000, 0, 1 / 20);
      state.last = now;
      const omega = (Math.PI * 2) / s.duration;
      const zeta = clamp(1 - s.bounce, 0.1, 1);
      const steps = Math.max(1, Math.ceil(elapsed / (1 / 240)));
      const dt = elapsed / steps;
      let active = false;

      springsRef.current.forEach((spring, id) => {
        if (!spring.shown) return;
        if (spring.dragging) {
          paint(id, spring);
          return;
        }
        if (now < spring.start) {
          active = true;
          return;
        }
        for (let i = 0; i < steps; i++) {
          spring.vx +=
            (-omega * omega * (spring.x - spring.tx) -
              2 * zeta * omega * spring.vx) *
            dt;
          spring.vy +=
            (-omega * omega * (spring.y - spring.ty) -
              2 * zeta * omega * spring.vy) *
            dt;
          spring.vs +=
            (-omega * omega * (spring.s - 1) - 2 * zeta * omega * spring.vs) *
            dt;
          spring.x += spring.vx * dt;
          spring.y += spring.vy * dt;
          spring.s += spring.vs * dt;
        }
        const resting =
          Math.abs(spring.x - spring.tx) < 0.05 &&
          Math.abs(spring.y - spring.ty) < 0.05 &&
          Math.abs(spring.s - 1) < 0.0005 &&
          Math.abs(spring.vx) + Math.abs(spring.vy) < 0.05 &&
          Math.abs(spring.vs) < 0.001;
        if (resting) {
          spring.x = spring.tx;
          spring.y = spring.ty;
          spring.s = 1;
          spring.vx = 0;
          spring.vy = 0;
          spring.vs = 0;
        } else {
          active = true;
        }
        if (spring.reveal < 1) {
          spring.reveal = clamp(
            (now - spring.start) / (s.duration * 1000),
            0,
            1,
          );
          if (spring.reveal < 1) active = true;
        }
        paint(id, spring);
      });

      if (active) state.raf = requestAnimationFrame(frame);
    };

    state.raf = requestAnimationFrame(frame);
  }, [paint, settingsRef, springsRef]);

  useIsoLayoutEffect(() => {
    kickRef.current = kick;
  }, [kick]);

  const flushReveals = useCallback(() => {
    engineRef.current.flush = 0;
    const s = settingsRef.current;
    const batch: Array<{ id: string; spring: MasonrySpring }> = [];
    pendingRef.current.forEach((id) => {
      const spring = springsRef.current.get(id);
      if (spring && !spring.shown) batch.push({ id, spring });
    });
    pendingRef.current.clear();
    if (!batch.length) return;
    batch.sort(
      (a, b) => a.spring.ty - b.spring.ty || a.spring.tx - b.spring.tx,
    );

    const now = performance.now();
    const still = prefersReducedMotion() || s.animateFrom === "none";
    const root = rootRef.current;
    const rootWidth = root?.clientWidth ?? 0;
    let centerY = 0;
    if (root) {
      const rect = root.getBoundingClientRect();
      const top = Math.max(0, -rect.top);
      const bottom = Math.min(rect.height, window.innerHeight - rect.top);
      centerY = bottom > top ? (top + bottom) / 2 : rect.height / 2;
    }

    batch.forEach(({ id, spring }, rank) => {
      spring.shown = true;
      spring.blur = s.blurToFocus && !still;
      if (still) {
        spring.x = spring.tx;
        spring.y = spring.ty;
        spring.s = 1;
        spring.reveal = 1;
        spring.start = now;
        paint(id, spring);
        return;
      }
      const direction =
        s.animateFrom === "random"
          ? DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)]
          : s.animateFrom;
      const distance = 60 + Math.min(spring.h, 280) * 0.35;
      spring.x = spring.tx;
      spring.y = spring.ty;
      spring.s = 0.96;
      if (direction === "center") {
        spring.x = rootWidth / 2 - spring.w / 2;
        spring.y = centerY - spring.h / 2;
        spring.s = 0.55;
      } else if (direction === "bottom") {
        spring.y += distance;
      } else if (direction === "top") {
        spring.y -= distance;
      } else if (direction === "left") {
        spring.x -= distance;
      } else if (direction === "right") {
        spring.x += distance;
      }
      spring.vx = 0;
      spring.vy = 0;
      spring.vs = 0;
      spring.reveal = 0;
      spring.start = now + rank * s.stagger * 1000;
      paint(id, spring);
    });
    kickRef.current();
  }, [paint, pendingRef, rootRef, settingsRef, springsRef]);

  const requestReveal = useCallback(
    (id: string) => {
      const spring = springsRef.current.get(id);
      if (!spring || spring.shown) return;
      if (!loadedRef.current.has(id)) {
        waitingRef.current.add(id);
        return;
      }
      waitingRef.current.delete(id);
      pendingRef.current.add(id);
      if (!engineRef.current.flush) {
        engineRef.current.flush = requestAnimationFrame(flushReveals);
      }
    },
    [flushReveals, loadedRef, pendingRef, springsRef, waitingRef],
  );

  const revealRef = useRef(requestReveal);
  useIsoLayoutEffect(() => {
    revealRef.current = requestReveal;
  }, [requestReveal]);

  const markLoaded = useCallback(
    (id: string) => {
      loadedRef.current.add(id);
      const node = nodesRef.current.get(id);
      node?.querySelector("img")?.setAttribute("data-loaded", "");
      if (waitingRef.current.has(id)) requestReveal(id);
    },
    [loadedRef, nodesRef, requestReveal, waitingRef],
  );

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, [rootRef]);

  useEffect(() => {
    const known = measuredRef.current;
    const missing = itemsRef.current.filter(
      (item) => needsMeasure(item) && !known[keyOf(item)],
    );
    if (!missing.length) return undefined;
    let cancelled = false;
    const timer = setTimeout(() => {
      if (!cancelled) setMeasureTimedOut(true);
    }, 2500);
    missing.forEach((item) => {
      const image = new Image();
      image.onload = () => {
        if (cancelled || !image.naturalWidth) return;
        const ratio = image.naturalHeight / image.naturalWidth;
        setMeasured((current) => ({ ...current, [keyOf(item)]: ratio }));
      };
      image.src = item.img;
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [itemsKey]);

  useIsoLayoutEffect(() => {
    const previous = previousRef.current;
    const live = new Set(itemsRef.current.map(keyOf));
    const leaving: MasonryGhost[] = [];
    previous.forEach((entry, id) => {
      if (live.has(id)) return;
      const spring = springsRef.current.get(id);
      previous.delete(id);
      if (!spring?.shown) return;
      leaving.push({
        id,
        item: entry.item,
        x: spring.x,
        y: spring.y,
        s: spring.s,
        w: entry.w,
        h: entry.h,
      });
      springsRef.current.delete(id);
    });
    if (leaving.length) {
      setGhosts((current) => [
        ...current.filter((ghost) => !live.has(ghost.id)),
        ...leaving,
      ]);
    }
  }, [itemsKey, springsRef]);

  useIsoLayoutEffect(() => {
    if (stacked) return;
    if (!layout) return;
    const root = rootRef.current;
    const instant = prefersReducedMotion();
    layout.tiles.forEach((tile) => {
      const node = nodesRef.current.get(tile.id);
      let spring = springsRef.current.get(tile.id);
      if (!spring) {
        spring = {
          x: tile.x,
          y: tile.y,
          s: 1,
          vx: 0,
          vy: 0,
          vs: 0,
          tx: tile.x,
          ty: tile.y,
          w: tile.w,
          h: tile.h,
          shown: false,
          dragging: false,
          blur: false,
          reveal: 0,
          start: 0,
        };
        springsRef.current.set(tile.id, spring);
        if (node) {
          node.style.opacity = "0";
          node.style.transform = `translate3d(${tile.x}px, ${tile.y}px, 0)`;
        }
      } else if (
        spring.shown &&
        Math.abs(spring.w - tile.w) > 0.5 &&
        !instant
      ) {
        spring.s *= spring.w / tile.w;
      }
      spring.tx = tile.x;
      spring.ty = tile.y;
      spring.w = tile.w;
      spring.h = tile.h;
      if (!spring.shown) {
        spring.x = tile.x;
        spring.y = tile.y;
        if (node) {
          node.style.transform = `translate3d(${tile.x}px, ${tile.y}px, 0)`;
        }
      } else if (instant && !spring.dragging) {
        spring.x = tile.x;
        spring.y = tile.y;
        spring.s = 1;
        paint(tile.id, spring);
      }
      previousRef.current.set(tile.id, {
        item: tile.item,
        w: tile.w,
        h: tile.h,
      });
    });
    if (root) root.style.height = `${layout.height}px`;
    kick();
  });

  useEffect(() => {
    if (stacked || !layout) return undefined;
    const ids = layout.tiles.map((tile) => tile.id);
    const reveal = (id: string) => revealRef.current(id);
    if (!revealOnScroll || typeof IntersectionObserver === "undefined") {
      ids.forEach(reveal);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("data-id");
          if (id) reveal(id);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    ids.forEach((id) => {
      const node = nodesRef.current.get(id);
      if (node && !springsRef.current.get(id)?.shown) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [layout, nodesRef, revealOnScroll, springsRef, stacked]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    waitingRef.current.forEach((id) => {
      timers.push(
        setTimeout(() => {
          if (!waitingRef.current.has(id)) return;
          loadedRef.current.add(id);
          revealRef.current(id);
        }, 2500),
      );
    });
    return () => {
      timers.forEach(clearTimeout);
    };
  }, [layout, loadedRef, waitingRef]);

  useEffect(() => {
    ghosts.forEach((ghost) => {
      const node = ghostsRef.current.get(ghost.id);
      if (!node || node.getAttribute("data-leaving")) return;
      node.setAttribute("data-leaving", "");
      const from = `translate3d(${ghost.x}px, ${ghost.y}px, 0) scale(${ghost.s})`;
      const to = `translate3d(${ghost.x + ghost.w * 0.04}px, ${ghost.y + ghost.h * 0.04}px, 0) scale(${ghost.s * 0.92})`;
      const animation = node.animate(
        [
          { transform: from, opacity: 1 },
          { transform: to, opacity: 0 },
        ],
        {
          duration: prefersReducedMotion() ? 1 : 320,
          easing: "cubic-bezier(0.4, 0, 1, 1)",
          fill: "forwards",
        },
      );
      animation.finished
        .then(() =>
          setGhosts((current) =>
            current.filter((entry) => entry.id !== ghost.id),
          ),
        )
        .catch(() => {});
    });
  }, [ghosts]);

  useEffect(() => {
    const strength = clamp(parallax, 0, 1);
    const layers = () =>
      Array.from(nodesRef.current.values()).map((node) =>
        node.querySelector<HTMLElement>("[data-parallax]"),
      );
    if (!strength || !layout) {
      layers().forEach((layer) => {
        if (layer) layer.style.transform = "";
      });
      return undefined;
    }
    let rafId = 0;
    const scroller = scrollerOf(rootRef.current);
    const update = () => {
      rafId = 0;
      const frame = scroller
        ? scroller.getBoundingClientRect()
        : { top: 0, bottom: window.innerHeight };
      const top = Math.max(frame.top, 0);
      const bottom = Math.min(frame.bottom, window.innerHeight);
      const center = (top + bottom) / 2;
      nodesRef.current.forEach((node) => {
        const layer = node.querySelector<HTMLElement>("[data-parallax]");
        if (!layer) return;
        const rect = node.getBoundingClientRect();
        if (rect.bottom < top - 200 || rect.top > bottom + 200) return;
        const reach = strength * 0.2 * rect.height;
        const shift = clamp(
          -(rect.top + rect.height / 2 - center) * strength * 0.25,
          -reach,
          reach,
        );
        layer.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(${(1 + strength * 0.4 + 0.002).toFixed(3)})`;
      });
    };
    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
    };
  }, [layout, nodesRef, parallax, rootRef]);

  useEffect(() => {
    const state = engineRef.current;
    return () => {
      cancelAnimationFrame(state.raf);
      cancelAnimationFrame(state.flush);
    };
  }, []);

  return {
    width,
    measured,
    ready,
    layout,
    ghosts,
    ghostsRef,
    paint,
    kick,
    markLoaded,
  };
}
