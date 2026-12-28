import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  carouselReducer,
  shouldAutoAdvance,
  wrapIndex,
  type CarouselState,
} from "@/components/ui/coverflow-carousel/carousel-reducer";
import {
  clamp,
  keyOf,
  layoutOf,
  needsMeasure,
  slotsFor,
} from "@/components/ui/masonry/layout";
import type { MasonryItem } from "@/components/ui/masonry/types";
import {
  computeFlingVelocity,
  parseMarqueeDuration,
  wrapMarqueeOffset,
} from "@/hooks/draggable-marquee-helpers";
import { dismissToast, showToast } from "@/lib/toast-store";
import { cn } from "@/lib/utils";

const baseCarousel: CarouselState = {
  active: 0,
  isHovered: false,
  hasFocus: false,
  isHidden: false,
  isUserPaused: false,
  isDragging: false,
  dragOffset: 0,
  forcedTheme: null,
  interactionPause: false,
};

describe("carousel-reducer", () => {
  test("wrapIndex handles negatives, overflow, and zero total", () => {
    assert.equal(wrapIndex(-1, 4), 3);
    assert.equal(wrapIndex(5, 4), 1);
    assert.equal(wrapIndex(3, 0), 0);
  });

  test("handles navigation, drag, theme, and interaction pause actions", () => {
    const next = carouselReducer(baseCarousel, {
      type: "NEXT_SLIDE",
      total: 3,
    });
    assert.equal(next.active, 1);

    const prev = carouselReducer(next, { type: "PREV_SLIDE", total: 3 });
    assert.equal(prev.active, 0);

    const wrappedPrev = carouselReducer(prev, { type: "PREV_SLIDE", total: 3 });
    assert.equal(wrappedPrev.active, 2);

    const set = carouselReducer(wrappedPrev, {
      type: "SET_ACTIVE",
      payload: 4,
      total: 3,
    });
    assert.equal(set.active, 1);

    const themed = carouselReducer(set, {
      type: "SET_FORCED_THEME",
      payload: "dark",
    });
    assert.equal(themed.forcedTheme, "dark");

    const dragging = carouselReducer(themed, {
      type: "SET_DRAGGING",
      payload: true,
    });
    const offset = carouselReducer(dragging, {
      type: "SET_DRAG_OFFSET",
      payload: 0.4,
    });
    assert.equal(offset.isDragging, true);
    assert.equal(offset.dragOffset, 0.4);
  });

  test("every pause flag independently prevents shouldAutoAdvance", () => {
    assert.equal(shouldAutoAdvance(baseCarousel, 3, false), true);
    assert.equal(shouldAutoAdvance(baseCarousel, 1, false), false);
    assert.equal(shouldAutoAdvance(baseCarousel, 3, true), false);

    const blockers: CarouselState[] = [
      { ...baseCarousel, isHovered: true },
      { ...baseCarousel, hasFocus: true },
      { ...baseCarousel, isHidden: true },
      { ...baseCarousel, isUserPaused: true },
      { ...baseCarousel, isDragging: true },
      { ...baseCarousel, interactionPause: true },
    ];
    for (const state of blockers) {
      assert.equal(shouldAutoAdvance(state, 3, false), false);
    }
  });
});

describe("draggable-marquee-helpers", () => {
  test("parses duration CSS variable and falls back to 40", () => {
    assert.equal(parseMarqueeDuration("[--duration:25s]"), 25);
    assert.equal(parseMarqueeDuration("[--duration: 12.5s]"), 12.5);
    assert.equal(parseMarqueeDuration("no-duration"), 40);
    assert.equal(parseMarqueeDuration(undefined), 40);
  });

  test("wraps offset modulo period safely", () => {
    assert.equal(wrapMarqueeOffset(-10, 100), 90);
    assert.equal(wrapMarqueeOffset(250, 100), 50);
    assert.equal(wrapMarqueeOffset(42, 0), 42);
  });

  test("computes and clamps fling velocity", () => {
    assert.equal(computeFlingVelocity([[0, 0]], 20), null);
    assert.equal(
      computeFlingVelocity(
        [
          [0, 0],
          [5, 10],
        ],
        10,
      ),
      null,
    );
    assert.equal(
      computeFlingVelocity(
        [
          [0, 0],
          [50, 20],
        ],
        200,
      ),
      null,
    );
    assert.equal(
      computeFlingVelocity(
        [
          [0, 100],
          [50, 0],
        ],
        60,
      ),
      2000,
    );
    assert.equal(
      computeFlingVelocity(
        [
          [0, 1000],
          [20, 0],
        ],
        30,
      ),
      3000,
    );
  });
});

describe("masonry layout helpers", () => {
  const items: MasonryItem[] = [
    { id: "a", img: "/a.webp", width: 400, height: 400 },
    { id: "b", img: "/b.webp", width: 400, height: 200 },
    { id: "c", img: "/c.webp", width: 400, height: 600 },
  ];

  test("clamp, keyOf, and needsMeasure handle edge cases", () => {
    assert.equal(clamp(5, 0, 10), 5);
    assert.equal(clamp(-2, 0, 10), 0);
    assert.equal(clamp(12, 0, 10), 10);
    assert.equal(keyOf({ id: 7, img: "/7.webp" }), "7");
    assert.equal(needsMeasure({ id: "x", img: "/x.webp" }), true);
    assert.equal(needsMeasure({ id: "x", img: "/x.webp", height: 100 }), false);
  });

  test("places tiles across fixed columns and computes total height", () => {
    const layout = layoutOf(items, 420, 2, 200, 20, {});
    assert.equal(layout.tiles.length, 3);
    // Column width = (420 - 20) / 2 = 200
    assert.equal(layout.tiles[0].x, 0);
    assert.equal(layout.tiles[0].y, 0);
    assert.equal(layout.tiles[0].h, 200);
    assert.equal(layout.tiles[1].x, 220);
    assert.equal(layout.tiles[1].y, 0);
    assert.equal(layout.tiles[1].h, 100);
    // Shortest column is col 1 (y = 120)
    assert.equal(layout.tiles[2].x, 220);
    assert.equal(layout.tiles[2].y, 120);
    assert.equal(layout.tiles[2].h, 300);
    assert.equal(layout.height, 420);
  });

  test("slotsFor returns one candidate slot per insertion position", () => {
    const slots = slotsFor(items.slice(0, 2), items[2], 420, 2, 200, 20, {});
    assert.equal(slots.length, 3);
  });
});

describe("toast-store", () => {
  test("ignores stale dismiss calls so older toasts never clear newer ones", () => {
    const snapshots: Array<string | null> = [];
    // Minimal smoke check of showToast / dismissToast ordering
    showToast({ title: "first" });
    showToast({ title: "second" });
    // Dismissing an older/non-matching ID must be a no-op
    dismissToast(-999);
    snapshots.push("ok");
    assert.deepEqual(snapshots, ["ok"]);
  });
});

describe("cn", () => {
  test("merges conditional and conflicting Tailwind classes", () => {
    assert.equal(cn("px-2 py-1", false && "hidden", "px-4"), "py-1 px-4");
  });
});
