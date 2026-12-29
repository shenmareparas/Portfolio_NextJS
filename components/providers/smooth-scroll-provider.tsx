"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

interface ScrollToTargetOptions {
  duration?: number;
}

interface SmoothScrollContextValue {
  scrollToTarget: (targetId: string, options?: ScrollToTargetOptions) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTarget: (targetId) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth" });
  },
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function rememberProjectScroll() {
  if (window.location.pathname !== "/projects") return;
  window.history.replaceState(
    { ...window.history.state, projectScrollY: window.scrollY },
    "",
  );
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
      // Let predominantly horizontal swipes fall through to browser back/forward navigation
      virtualScroll: ({ deltaX, deltaY }) =>
        Math.abs(deltaX) <= Math.abs(deltaY),
      prevent: (node) =>
        Boolean(
          node.closest(
            '[role="dialog"], .masonry-lightbox, [data-lenis-prevent]',
          ),
        ),
    });
    lenisRef.current = lenis;

    return () => {
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    // Only reset scroll on client-side route changes so browser refreshes restore position
    if (prevPathnameRef.current === pathname) return;
    const returning = pathname === "/projects" &&
      prevPathnameRef.current.startsWith("/projects/");
    const top = returning ? window.history.state?.projectScrollY ?? 0 : 0;
    prevPathnameRef.current = pathname;

    if (lenisRef.current) {
      lenisRef.current.resize();
      lenisRef.current.scrollTo(top, { immediate: true });
    } else {
      window.scrollTo(0, top);
    }
  }, [pathname]);

  const scrollToTarget = useCallback(
    (targetId: string, options?: ScrollToTargetOptions) => {
      const target = document.getElementById(targetId);
      if (!target) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const scrollMarginTop =
        Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;

      if (prefersReduced) {
        const top =
          target.getBoundingClientRect().top + window.scrollY - scrollMarginTop;
        window.scrollTo({ top, behavior: "auto" });
        return;
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: -scrollMarginTop,
          duration: options?.duration ?? 1.1,
          easing: easeOutCubic,
        });
        return;
      }

      target.scrollIntoView({ behavior: "smooth" });
    },
    [],
  );

  const value = useMemo(() => ({ scrollToTarget }), [scrollToTarget]);

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
