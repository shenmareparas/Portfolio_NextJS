"use client";

import { useEffect, useState, useMemo, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { setGlobalKeyboardNav } from "@/hooks/use-card-grid-nav";
import {
  CommandPaletteProps,
  PaletteCategoryFilter,
  PaletteItem,
} from "./command-palette/types";
import { useCommandPaletteActions } from "./command-palette/use-command-palette-actions";
import { useCommandPaletteItems } from "./command-palette/use-command-palette-items";
import { useCommandPaletteHoverScroll } from "./command-palette/use-command-palette-hover-scroll";
import { CommandPaletteFilterBar } from "./command-palette/command-palette-filter-bar";
import {
  CommandPaletteHeader,
  CommandPaletteResults,
  CommandPaletteFooter,
} from "./command-palette/command-palette-parts";

function focusMainContent() {
  requestAnimationFrame(() => {
    const main = document.getElementById("main-content");
    if (main) {
      main.focus({ preventScroll: true });
    }
  });
}

function CommandPaletteModal({
  onClose,
  onOpenShortcuts,
}: {
  onClose: () => void;
  onOpenShortcuts?: () => void;
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<PaletteCategoryFilter>("All");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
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

  const { resolvedTheme, toggleTheme, copyEmail, copyPhone, copyCurrentUrl } =
    useCommandPaletteActions();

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

  const queryMatchedItems = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords?.some((k) => k.toLowerCase().includes(q)),
    );
  }, [allItems, query]);

  const categoryCounts = useMemo(() => {
    const counts: Record<PaletteCategoryFilter, number> = {
      All: queryMatchedItems.length,
      Navigation: 0,
      Projects: 0,
      Blog: 0,
      Actions: 0,
    };
    for (const item of queryMatchedItems) {
      counts[item.category] += 1;
    }
    return counts;
  }, [queryMatchedItems]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return queryMatchedItems;
    return queryMatchedItems.filter((item) => item.category === activeCategory);
  }, [queryMatchedItems, activeCategory]);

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

  const handleCloseWithFocusRestore = useCallback(() => {
    inputRef.current?.blur();
    onClose();
    focusMainContent();
  }, [onClose]);

  const handleSelectItem = useCallback(
    (item: PaletteItem) => {
      setGlobalKeyboardNav(true);
      inputRef.current?.blur();
      onClose();
      item.onSelect();
      focusMainContent();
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
      if (filteredItems.length === 0) return;
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < filteredItems.length - 1 ? prev + 1 : 0,
      );
    } else if (e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey)) {
      if (filteredItems.length === 0) return;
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
      handleCloseWithFocusRestore();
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

  const handleSelectCategory = useCallback(
    (category: PaletteCategoryFilter) => {
      setKeyboardNavActive(true);
      setActiveCategory(category);
      setSelectedIndex(0);
      if (listRef.current) {
        listRef.current.scrollTop = 0;
      }
    },
    [setKeyboardNavActive],
  );

  const handleResetFilters = useCallback(() => {
    setKeyboardNavActive(true);
    setQuery("");
    setActiveCategory("All");
    setSelectedIndex(0);
    inputRef.current?.focus({ preventScroll: true });
  }, [setKeyboardNavActive]);

  const activeItem =
    selectedIndex >= 0 ? filteredItems[selectedIndex] : undefined;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-[10vh] sm:pt-[12vh] overscroll-contain">
      <m.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
        onClick={handleCloseWithFocusRestore}
        className="fixed inset-0 bg-background/60 backdrop-blur-sm dark:bg-black/60 overscroll-contain touch-none"
        aria-hidden="true"
      />

      <m.div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, scale: 0.97, y: -10 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.97, y: -8 }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 0.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-10 flex h-[min(72vh,580px)] max-h-[calc(100svh-5rem)] w-full max-w-[640px] flex-col overflow-hidden rounded-xl border border-border/60 bg-background/85 text-foreground shadow-[0_24px_70px_-18px_rgb(0_0_0/0.28)] backdrop-blur-xl backdrop-saturate-150 dark:bg-background/75 dark:shadow-[0_28px_80px_-18px_rgb(0_0_0/0.8)] overscroll-contain"
      >
        <CommandPaletteHeader
          inputRef={inputRef}
          query={query}
          activeItemId={activeItem?.id}
          onQueryChange={handleQueryChange}
          onClearQuery={() => handleQueryChange("")}
          onKeyDown={handleKeyDown}
        />

        <CommandPaletteFilterBar
          activeCategory={activeCategory}
          counts={categoryCounts}
          onSelectCategory={handleSelectCategory}
        />

        <CommandPaletteResults
          listRef={listRef}
          filteredItems={filteredItems}
          selectedIndex={selectedIndex}
          query={query}
          activeCategory={activeCategory}
          onSelectItem={handleSelectItem}
          onHoverIndex={handleHoverIndex}
          onResetFilters={handleResetFilters}
          onWheel={handleWheel}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onMouseLeave={handleMouseLeave}
        />

        <CommandPaletteFooter
          actionLabel={activeItem?.actionLabel}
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
