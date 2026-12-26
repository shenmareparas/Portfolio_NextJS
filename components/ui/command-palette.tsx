"use client";

import { useEffect, useState, useMemo, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, m } from "framer-motion";
import { createPortal } from "react-dom";
import { profile } from "@/data/profile";
import { useToast } from "@/hooks/use-toast";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { setGlobalKeyboardNav } from "@/hooks/use-card-grid-nav";
import { copyText } from "@/lib/clipboard";
import { CommandPaletteProps, PaletteItem } from "./command-palette/types";
import { useCommandPaletteItems } from "./command-palette/use-command-palette-items";
import { useCommandPaletteHoverScroll } from "./command-palette/use-command-palette-hover-scroll";
import {
  CommandPaletteHeader,
  CommandPaletteResults,
  CommandPaletteFooter,
} from "./command-palette/command-palette-parts";

function CommandPaletteModal({
  onClose,
  onOpenShortcuts,
}: {
  onClose: () => void;
  onOpenShortcuts?: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { toast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const {
    isKeyboardNavRef,
    handleHoverIndex,
    handleScroll,
    handleWheel,
    handlePointerDown,
    handleMouseLeave,
    setKeyboardNavActive,
  } = useCommandPaletteHoverScroll({
    listRef,
    selectedIndex,
    setSelectedIndex,
  });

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

  const copyEmail = useCallback(async () => {
    const ok = await copyText(profile.email);
    if (!ok) {
      toast({
        title: "Copy failed",
        description: `Reach me directly at ${profile.email}`,
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Email copied",
      description: `${profile.email} copied to clipboard.`,
      variant: "success",
    });
  }, [toast]);

  const copyPhone = useCallback(async () => {
    const ok = await copyText(profile.phone);
    if (!ok) {
      toast({
        title: "Copy failed",
        description: `Reach me directly at ${profile.phone}`,
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Phone number copied",
      description: `${profile.phone} copied to clipboard.`,
      variant: "success",
    });
  }, [toast]);

  const copyCurrentUrl = useCallback(async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const ok = url ? await copyText(url) : false;
    if (!ok) {
      toast({
        title: "Copy failed",
        description: "Unable to copy the current page link.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Link copied",
      description: "Current page URL copied to clipboard.",
      variant: "success",
    });
  }, [toast]);

  const allItems = useCommandPaletteItems({
    router,
    resolvedTheme,
    toggleTheme,
    copyEmail,
    copyPhone,
    copyCurrentUrl,
    onOpenShortcuts,
  });

  useScrollLock(true);

  const filteredItems = useMemo(() => {
    if (!query.trim()) return allItems;
    const q = query.toLowerCase().trim();
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords?.some((k) => k.toLowerCase().includes(q)),
    );
  }, [allItems, query]);

  // Scroll active item into view ONLY during keyboard navigation
  useEffect(() => {
    if (!listRef.current || !isKeyboardNavRef.current || selectedIndex < 0)
      return;
    const activeEl = listRef.current.querySelector(
      `[data-item-index="${selectedIndex}"]`,
    );
    if (activeEl) {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }, [isKeyboardNavRef, selectedIndex]);

  const handleSelectItem = useCallback(
    (item: PaletteItem) => {
      setGlobalKeyboardNav(true);
      inputRef.current?.blur();
      onClose();
      item.onSelect();
      requestAnimationFrame(() => {
        const main = document.getElementById("main-content");
        if (main) {
          main.focus({ preventScroll: true });
        }
      });
    },
    [onClose],
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    setKeyboardNavActive(true);
    if (e.key === "?") {
      e.preventDefault();
      inputRef.current?.blur();
      onClose();
      onOpenShortcuts?.();
      return;
    }
    if (e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey)) {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < filteredItems.length - 1 ? prev + 1 : 0,
      );
    } else if (e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey)) {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : filteredItems.length - 1,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const activeIndex = selectedIndex >= 0 ? selectedIndex : 0;
      const activeItem = filteredItems[activeIndex];
      if (activeItem) {
        handleSelectItem(activeItem);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      inputRef.current?.blur();
      onClose();
      requestAnimationFrame(() => {
        const main = document.getElementById("main-content");
        if (main) {
          main.focus({ preventScroll: true });
        }
      });
    }
  };

  const handleQueryChange = useCallback(
    (newQuery: string) => {
      setKeyboardNavActive(true);
      setQuery(newQuery);
      setSelectedIndex(0);
    },
    [setKeyboardNavActive],
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-16 sm:pt-24 overscroll-contain">
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={() => {
          inputRef.current?.blur();
          onClose();
          requestAnimationFrame(() => {
            const main = document.getElementById("main-content");
            if (main) {
              main.focus({ preventScroll: true });
            }
          });
        }}
        className="fixed inset-0 bg-background/80 backdrop-blur-md overscroll-contain touch-none"
        aria-hidden="true"
      />

      <m.div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        initial={{ opacity: 0, scale: 0.96, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -8 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-xl max-h-[70vh] flex flex-col rounded-xl border border-border bg-card shadow-2xl overflow-hidden overscroll-contain"
      >
        <CommandPaletteHeader
          inputRef={inputRef}
          query={query}
          activeItemId={filteredItems[selectedIndex]?.id}
          onQueryChange={handleQueryChange}
          onKeyDown={handleKeyDown}
        />

        <CommandPaletteResults
          listRef={listRef}
          filteredItems={filteredItems}
          selectedIndex={selectedIndex}
          query={query}
          onSelectItem={handleSelectItem}
          onHoverIndex={handleHoverIndex}
          onWheel={handleWheel}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onMouseLeave={handleMouseLeave}
        />

        <CommandPaletteFooter
          onOpenShortcuts={() => {
            onClose();
            onOpenShortcuts?.();
          }}
        />
      </m.div>
    </div>
  );
}

export function CommandPalette({
  isOpen,
  onClose,
  onOpenShortcuts,
}: CommandPaletteProps) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <CommandPaletteModal
          onClose={onClose}
          onOpenShortcuts={onOpenShortcuts}
        />
      )}
    </AnimatePresence>,
    document.body,
  );
}
