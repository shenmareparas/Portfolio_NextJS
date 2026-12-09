"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useNavigation } from "@/components/providers/navigation-provider";
import { AnimatePresence, m } from "framer-motion";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { useGlobalKeyboardShortcuts } from "./use-global-keyboard-shortcuts";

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

interface KeyboardContextType {
  isCommandPaletteOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  isHelpOpen: boolean;
  openHelp: () => void;
  closeHelp: () => void;
}

const KeyboardContext = createContext<KeyboardContextType | null>(null);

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

export function KeyboardProvider({ children }: { children: React.ReactNode }) {
  const [isCommandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [hasOpenedPalette, setPaletteEverOpened] = useState(false);
  const [isHelpOpen, setHelpOpen] = useState(false);
  const [hasOpenedHelp, setHelpEverOpened] = useState(false);
  const [activeChord, setActiveChord] = useState<string | null>(null);

  const router = useRouter();
  const pathname = usePathname();
  const { previousPath } = useNavigation();
  const { resolvedTheme, setTheme } = useTheme();

  const openCommandPalette = useCallback(() => {
    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
    ) {
      document.activeElement.blur();
    }
    setHelpOpen(false);
    setPaletteEverOpened(true);
    setCommandPaletteOpen(true);
  }, []);

  const closeCommandPalette = useCallback(() => {
    setCommandPaletteOpen(false);
  }, []);

  const openHelp = useCallback(() => {
    setCommandPaletteOpen(false);
    setHelpEverOpened(true);
    setHelpOpen(true);
  }, []);

  const closeHelp = useCallback(() => {
    setHelpOpen(false);
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    if (document.startViewTransition) {
      document.startViewTransition(() => {
        setTheme(nextTheme);
      });
    } else {
      setTheme(nextTheme);
    }
  }, [resolvedTheme, setTheme]);

  const shortcutsConfig = useMemo(
    () => ({
      isCommandPaletteOpen,
      isHelpOpen,
      activeChord,
      router,
      pathname,
      previousPath,
      toggleTheme,
      openCommandPalette,
      setCommandPaletteOpen,
      setPaletteEverOpened,
      setHelpOpen,
      setHelpEverOpened,
      setActiveChord,
    }),
    [
      isCommandPaletteOpen,
      isHelpOpen,
      activeChord,
      router,
      pathname,
      previousPath,
      toggleTheme,
      openCommandPalette,
    ],
  );

  useGlobalKeyboardShortcuts(shortcutsConfig);
  useScrollLock(isCommandPaletteOpen || isHelpOpen);

  const contextValue = useMemo(
    () => ({
      isCommandPaletteOpen,
      openCommandPalette,
      closeCommandPalette,
      isHelpOpen,
      openHelp,
      closeHelp,
    }),
    [
      isCommandPaletteOpen,
      openCommandPalette,
      closeCommandPalette,
      isHelpOpen,
      openHelp,
      closeHelp,
    ],
  );

  return (
    <KeyboardContext.Provider value={contextValue}>
      {children}

      {/* Global Modals (loaded lazily on first interaction) */}
      {hasOpenedPalette && (
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={closeCommandPalette}
          onOpenShortcuts={openHelp}
        />
      )}
      {hasOpenedHelp && (
        <KeyboardShortcutsDialog isOpen={isHelpOpen} onClose={closeHelp} />
      )}

      {/* Active Chord Micro Indicator */}
      <ChordIndicator activeChord={activeChord} />
    </KeyboardContext.Provider>
  );
}

export function useKeyboard() {
  const context = useContext(KeyboardContext);
  if (!context) {
    throw new Error("useKeyboard must be used within a KeyboardProvider");
  }
  return context;
}
