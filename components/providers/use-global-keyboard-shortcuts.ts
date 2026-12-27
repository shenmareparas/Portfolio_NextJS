"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { setGlobalKeyboardNav } from "@/hooks/use-card-grid-nav";

export interface GlobalShortcutsConfig {
  isCommandPaletteOpen: boolean;
  isHelpOpen: boolean;
  activeChord: string | null;
  router: ReturnType<typeof useRouter>;
  pathname: string;
  previousPath: string | null;
  toggleTheme: () => void;
  openCommandPalette: () => void;
  setCommandPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setPaletteEverOpened: React.Dispatch<React.SetStateAction<boolean>>;
  setHelpOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setHelpEverOpened: React.Dispatch<React.SetStateAction<boolean>>;
  setActiveChord: React.Dispatch<React.SetStateAction<string | null>>;
}

const ROUTE_BY_NUMBER: Record<string, string> = {
  "1": "/",
  "2": "/projects",
  "3": "/about",
  "4": "/contact",
};

const ROUTE_BY_CHORD: Record<string, string> = {
  h: "/",
  p: "/projects",
  a: "/about",
  c: "/contact",
};

function navigateAndFocusMain(
  router: ReturnType<typeof useRouter>,
  route: string,
) {
  setGlobalKeyboardNav(true);
  router.push(route);
  requestAnimationFrame(() => {
    document.getElementById("main-content")?.focus({ preventScroll: true });
  });
}

export function useGlobalKeyboardShortcuts(config: GlobalShortcutsConfig) {
  const chordTimerRef = useRef<NodeJS.Timeout | null>(null);
  const stateRef = useRef(config);

  useEffect(() => {
    stateRef.current = config;
  }, [config]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const s = stateRef.current;

      const navigateBackFromProject = () => {
        if (
          s.pathname?.startsWith("/projects/") &&
          s.pathname !== "/projects"
        ) {
          if (s.previousPath === "/projects") {
            s.router.back();
          } else {
            s.router.push("/projects");
          }
          return true;
        }
        return false;
      };

      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (e.key === "Escape") {
        if (s.isCommandPaletteOpen) {
          e.preventDefault();
          s.setCommandPaletteOpen(false);
          return;
        }
        if (s.isHelpOpen) {
          e.preventDefault();
          s.setHelpOpen(false);
          return;
        }
        if (isInput) {
          target.blur();
          return;
        }
        if (document.querySelector('[role="dialog"], dialog[open]')) return;

        if (navigateBackFromProject()) {
          e.preventDefault();
          return;
        }
      }

      if (e.key === "Backspace") {
        if (isInput || s.isCommandPaletteOpen || s.isHelpOpen) return;
        if (document.querySelector('[role="dialog"], dialog[open]')) return;

        if (navigateBackFromProject()) {
          e.preventDefault();
          return;
        }
      }

      if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        if (
          document.activeElement instanceof HTMLElement &&
          document.activeElement !== document.body
        ) {
          document.activeElement.blur();
        }
        s.setPaletteEverOpened(true);
        s.setCommandPaletteOpen((prev) => !prev);
        s.setHelpOpen(false);
        return;
      }

      if (isInput) return;

      if (e.key === "/" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        s.openCommandPalette();
        return;
      }

      if (e.key === "?") {
        e.preventDefault();
        s.setHelpEverOpened(true);
        s.setHelpOpen((prev) => !prev);
        s.setCommandPaletteOpen(false);
        return;
      }

      if ((e.key === "t" || e.key === "T") && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        s.toggleTheme();
        return;
      }

      if ((e.key === "r" || e.key === "R") && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (!e.metaKey && !e.ctrlKey && !e.altKey) {
        const numberedRoute = ROUTE_BY_NUMBER[e.key];
        if (numberedRoute) {
          e.preventDefault();
          navigateAndFocusMain(s.router, numberedRoute);
          return;
        }
      }

      if (
        !s.activeChord &&
        (e.key === "g" || e.key === "G") &&
        !e.metaKey &&
        !e.ctrlKey
      ) {
        s.setActiveChord("g");
        if (chordTimerRef.current) clearTimeout(chordTimerRef.current);
        chordTimerRef.current = setTimeout(() => {
          s.setActiveChord(null);
        }, 1200);
        return;
      }

      if (s.activeChord === "g") {
        if (chordTimerRef.current) clearTimeout(chordTimerRef.current);
        s.setActiveChord(null);

        const chordRoute = ROUTE_BY_CHORD[e.key.toLowerCase()];
        if (chordRoute) {
          e.preventDefault();
          navigateAndFocusMain(s.router, chordRoute);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (chordTimerRef.current) {
        clearTimeout(chordTimerRef.current);
      }
    };
  }, []);
}
