"use client";

import { useEffect, useEffectEvent, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  setGlobalKeyboardNav,
  trackKeyboardNavigation,
} from "@/lib/keyboard-navigation";

interface GlobalShortcutsConfig {
  isCommandPaletteOpen: boolean;
  isHelpOpen: boolean;
  activeChord: string | null;
  router: ReturnType<typeof useRouter>;
  pathname: string;
  previousPath: string | null;
  toggleTheme: () => void;
  openCommandPalette: () => void;
  openHelp: () => void;
  closeDialog: () => void;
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
  useEffect(trackKeyboardNavigation, []);

  const handleKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.defaultPrevented) return;
    const navigateBackFromProject = () => {
      if (config.pathname.startsWith("/projects/")) {
        if (config.previousPath === "/projects") {
          config.router.back();
        } else {
          config.router.push("/projects");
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
      if (config.isCommandPaletteOpen || config.isHelpOpen) {
        e.preventDefault();
        config.closeDialog();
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
      if (isInput || config.isCommandPaletteOpen || config.isHelpOpen) return;
      if (document.querySelector('[role="dialog"], dialog[open]')) return;

      if (navigateBackFromProject()) {
        e.preventDefault();
        return;
      }
    }

    if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      if (config.isCommandPaletteOpen) config.closeDialog();
      else config.openCommandPalette();
      return;
    }

    if (isInput) return;

    if (e.key === "/" && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      config.openCommandPalette();
      return;
    }

    if (e.key === "?") {
      e.preventDefault();
      if (config.isHelpOpen) config.closeDialog();
      else config.openHelp();
      return;
    }

    if (config.isHelpOpen || config.isCommandPaletteOpen) return;

    if ((e.key === "t" || e.key === "T") && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      config.toggleTheme();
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
        navigateAndFocusMain(config.router, numberedRoute);
        return;
      }
    }

    if (
      !config.activeChord &&
      (e.key === "g" || e.key === "G") &&
      !e.metaKey &&
      !e.ctrlKey
    ) {
      config.setActiveChord("g");
      if (chordTimerRef.current) clearTimeout(chordTimerRef.current);
      chordTimerRef.current = setTimeout(() => {
        config.setActiveChord(null);
      }, 1200);
      return;
    }

    if (config.activeChord === "g") {
      if (chordTimerRef.current) clearTimeout(chordTimerRef.current);
      config.setActiveChord(null);

      const chordRoute = ROUTE_BY_CHORD[e.key.toLowerCase()];
      if (chordRoute) {
        e.preventDefault();
        navigateAndFocusMain(config.router, chordRoute);
      }
    }
  });

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (chordTimerRef.current) {
        clearTimeout(chordTimerRef.current);
      }
    };
  }, []);
}
