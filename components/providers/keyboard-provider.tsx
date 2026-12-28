"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useReducer,
  useRef,
} from "react";
import type { CommandIndex } from "@/types/command-index";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useNavigation } from "@/components/providers/navigation-provider";
import { AnimatePresence, m } from "framer-motion";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { useGlobalKeyboardShortcuts } from "./use-global-keyboard-shortcuts";
import { toggleThemeWithTransition } from "@/lib/theme-transition";

const CommandPalette = dynamic(
  () =>
    import("@/components/ui/command-palette").then((mod) => mod.CommandPalette),
  { ssr: false },
);

const KeyboardShortcutsDialog = dynamic(
  () =>
    import("@/components/ui/keyboard-shortcuts-dialog").then(
      (mod) => mod.KeyboardShortcutsDialog,
    ),
  { ssr: false },
);

const KeyboardContext = createContext<(() => void) | null>(null);

function useCommandIndex(isOpen: boolean) {
  const [index, setIndex] = useState<CommandIndex | null>();
  const loaded = Boolean(index);
  useEffect(() => {
    if (!isOpen || loaded) return;
    const controller = new AbortController();
    fetch("/api/command-index", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Command index unavailable");
        return response.json() as Promise<CommandIndex>;
      })
      .then((data) => {
        if (!controller.signal.aborted) setIndex(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setIndex(null);
      });
    return () => controller.abort();
  }, [isOpen, loaded]);
  return index;
}

function ChordIndicator({ activeChord }: { activeChord: string | null }) {
  return (
    <AnimatePresence>
      {activeChord && (
        <m.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-1.5 text-xs font-mono shadow-xl backdrop-blur-md"
        >
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="font-semibold text-foreground">{activeChord}</span>
          <span className="text-muted-foreground">
            then h (Home), p (Projects), a (About), c (Contact)
          </span>
        </m.div>
      )}
    </AnimatePresence>
  );
}

type Dialog = "palette" | "help" | null;
interface KeyboardDialogs {
  active: Dialog;
  hasOpenedPalette: boolean;
  hasOpenedHelp: boolean;
}

function selectDialog(state: KeyboardDialogs, active: Dialog): KeyboardDialogs {
  return {
    active,
    hasOpenedPalette: state.hasOpenedPalette || active === "palette",
    hasOpenedHelp: state.hasOpenedHelp || active === "help",
  };
}

export function KeyboardProvider({ children }: { children: React.ReactNode }) {
  const [{ active, hasOpenedPalette, hasOpenedHelp }, setDialog] = useReducer(
    selectDialog,
    {
      active: null,
      hasOpenedPalette: false,
      hasOpenedHelp: false,
    },
  );
  const isCommandPaletteOpen = active === "palette";
  const isHelpOpen = active === "help";
  const previousDialog = useRef<Dialog>(null);

  useEffect(() => {
    const justClosed = previousDialog.current !== null && active === null;
    previousDialog.current = active;
    if (!justClosed) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);

  const [activeChord, setActiveChord] = useState<string | null>(null);

  const index = useCommandIndex(isCommandPaletteOpen);
  const router = useRouter();
  const pathname = usePathname();
  const { previousPath } = useNavigation();
  const { setTheme } = useTheme();

  const openCommandPalette = useCallback(() => {
    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
    ) {
      document.activeElement.blur();
    }
    setDialog("palette");
  }, []);

  const openHelp = useCallback(() => setDialog("help"), []);
  const closeDialog = useCallback(() => setDialog(null), []);

  const toggleTheme = useCallback(() => {
    void toggleThemeWithTransition(setTheme);
  }, [setTheme]);

  useGlobalKeyboardShortcuts({
    isCommandPaletteOpen,
    isHelpOpen,
    activeChord,
    router,
    pathname,
    previousPath,
    toggleTheme,
    openCommandPalette,
    openHelp,
    closeDialog,
    setActiveChord,
  });
  useScrollLock(isCommandPaletteOpen || isHelpOpen);

  return (
    <KeyboardContext.Provider value={openCommandPalette}>
      {children}

      {/* Global Modals (loaded lazily on first interaction) */}
      {hasOpenedPalette && (
        <CommandPalette
          index={index}
          isOpen={isCommandPaletteOpen}
          onClose={closeDialog}
          onOpenShortcuts={openHelp}
        />
      )}
      {hasOpenedHelp && (
        <KeyboardShortcutsDialog isOpen={isHelpOpen} onClose={closeDialog} />
      )}

      {/* Active Chord Micro Indicator */}
      <ChordIndicator activeChord={activeChord} />
    </KeyboardContext.Provider>
  );
}

export function useOpenCommandPalette() {
  const context = useContext(KeyboardContext);
  if (!context) {
    throw new Error(
      "useOpenCommandPalette must be used within a KeyboardProvider",
    );
  }
  return context;
}
