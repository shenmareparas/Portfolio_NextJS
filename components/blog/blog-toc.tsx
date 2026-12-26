"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";

export interface BlogTocItem {
  id: string;
  heading: string;
}

interface BlogTocProps {
  items: BlogTocItem[];
}

interface IndicatorStyle {
  top: number;
  height: number;
  visible: boolean;
}

const READING_LINE_OFFSET = 140;
const CLICK_LOCK_FALLBACK_MS = 900;

export function BlogToc({ items }: BlogTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [indicator, setIndicator] = useState<IndicatorStyle>({
    top: 0,
    height: 0,
    visible: false,
  });
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());
  const lockedIdRef = useRef<string | null>(null);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { trigger } = useMobileHaptics();

  const updateIndicator = useCallback((id: string) => {
    const el = itemRefs.current.get(id);
    if (!el) return;
    setIndicator({
      top: el.offsetTop,
      height: el.offsetHeight,
      visible: true,
    });
  }, []);

  useEffect(() => {
    updateIndicator(activeId);
  }, [activeId, updateIndicator]);

  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver(() => {
      updateIndicator(activeId);
    });
    ro.observe(list);
    return () => ro.disconnect();
  }, [activeId, updateIndicator]);

  useEffect(() => {
    if (items.length === 0) return;

    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      if (lockedIdRef.current !== null) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        const lastId = items[items.length - 1]?.id;
        if (lastId) setActiveId(lastId);
        return;
      }

      let current = items[0].id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= READING_LINE_OFFSET) {
          current = item.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(computeActive);
    };

    const onScrollEnd = () => {
      if (lockedIdRef.current !== null) {
        lockedIdRef.current = null;
        if (unlockTimerRef.current !== null) {
          clearTimeout(unlockTimerRef.current);
          unlockTimerRef.current = null;
        }
      }
      onScroll();
    };

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      if (unlockTimerRef.current !== null) {
        clearTimeout(unlockTimerRef.current);
        unlockTimerRef.current = null;
      }
    };
  }, [items]);

  const lockForProgrammaticScroll = useCallback((targetId: string) => {
    lockedIdRef.current = targetId;
    if (unlockTimerRef.current !== null) {
      clearTimeout(unlockTimerRef.current);
    }
    unlockTimerRef.current = setTimeout(() => {
      lockedIdRef.current = null;
      unlockTimerRef.current = null;
    }, CLICK_LOCK_FALLBACK_MS);
  }, []);

  if (items.length === 0) return null;

  const handleBackToTop = () => {
    trigger("light");
    const firstId = items[0]?.id;
    if (firstId) {
      setActiveId(firstId);
      lockForProgrammaticScroll(firstId);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav aria-label="Contents" className="sticky top-24 space-y-4">
      <p className="pl-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Contents
      </p>

      <ul
        ref={listRef}
        className="relative space-y-1 border-l border-border/60"
      >
        <span
          aria-hidden="true"
          style={{
            transform: `translate3d(0, ${indicator.top}px, 0)`,
            height: indicator.height,
            opacity: indicator.visible ? 1 : 0,
          }}
          className="pointer-events-none absolute left-0 right-0 top-0 rounded-r-lg bg-muted/50 transition-[transform,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
        <span
          aria-hidden="true"
          style={{
            transform: `translate3d(0, ${indicator.top + 4}px, 0)`,
            height: Math.max(0, indicator.height - 8),
            opacity: indicator.visible ? 1 : 0,
          }}
          className="pointer-events-none absolute -left-px top-0 w-0.5 rounded-full bg-foreground transition-[transform,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />

        {items.map((item, idx) => {
          const isActive = activeId === item.id;
          const indexLabel = String(idx + 1).padStart(2, "0");

          return (
            <li
              key={item.id}
              ref={(node) => {
                if (node) itemRefs.current.set(item.id, node);
                else itemRefs.current.delete(item.id);
              }}
              className="relative"
            >
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => {
                  const target = document.getElementById(item.id);
                  if (!target) return;
                  e.preventDefault();
                  trigger("selection");
                  setActiveId(item.id);
                  lockForProgrammaticScroll(item.id);
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                  window.history.replaceState(null, "", `#${item.id}`);
                }}
                className={cn(
                  "group relative z-10 flex items-baseline gap-2.5 rounded-r-lg py-1.5 pl-3.5 pr-2 text-sm leading-snug transition-[color,transform] duration-250 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background no-underline",
                  isActive
                    ? "translate-x-0.5 font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-mono text-[11px] tabular-nums transition-colors duration-250",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {indexLabel}
                </span>
                <span>{item.heading}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="border-t border-border/40 pt-3 pl-3.5">
        <button
          type="button"
          onClick={handleBackToTop}
          className="group inline-flex items-center gap-1.5 rounded-md py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
        >
          <ArrowUp
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
          <span>Back to top</span>
        </button>
      </div>
    </nav>
  );
}
