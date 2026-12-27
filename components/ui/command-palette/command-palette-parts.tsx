"use client";

import { Fragment, useEffect } from "react";
import type React from "react";
import { Search, SearchX, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CommandPaletteItemRow } from "./command-palette-item-row";
import {
  PaletteActionLabel,
  PaletteCategoryFilter,
  PaletteItem,
} from "./types";

export function CommandPaletteFooter({
  actionLabel,
  onOpenShortcuts,
}: {
  actionLabel?: PaletteActionLabel;
  onOpenShortcuts?: () => void;
}) {
  return (
    <div className="flex items-center justify-between border-t border-border/60 bg-muted/35 px-4 py-2.5 text-[11px] text-muted-foreground">
      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-1 sm:flex">
          <kbd
            aria-hidden="true"
            className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border/80 bg-background px-1 font-mono text-[10px] font-medium text-foreground shadow-xs"
          >
            ↑
          </kbd>
          <kbd
            aria-hidden="true"
            className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border/80 bg-background px-1 font-mono text-[10px] font-medium text-foreground shadow-xs"
          >
            ↓
          </kbd>
          <span className="ml-0.5">Navigate</span>
        </span>

        <span className="flex items-center gap-1">
          <kbd
            aria-hidden="true"
            className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border/80 bg-background px-1.5 font-mono text-[10px] font-medium text-foreground shadow-xs"
          >
            ↵
          </kbd>
          <span className="ml-0.5">{actionLabel ?? "Select"}</span>
        </span>
      </div>

      <button
        type="button"
        tabIndex={-1}
        onClick={onOpenShortcuts}
        className="flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-0.5 transition-colors hover:bg-muted/80 hover:text-foreground"
      >
        <kbd
          aria-hidden="true"
          className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border/80 bg-background px-1 font-mono text-[10px] font-medium text-foreground shadow-xs"
        >
          ?
        </kbd>
        <span>Shortcuts</span>
      </button>
    </div>
  );
}

interface CommandPaletteResultsProps {
  listRef: React.RefObject<HTMLDivElement | null>;
  filteredItems: PaletteItem[];
  selectedIndex: number;
  query: string;
  activeCategory: PaletteCategoryFilter;
  onSelectItem: (item: PaletteItem) => void;
  onHoverIndex: (index: number) => void;
  onResetFilters: () => void;
  onWheel?: () => void;
  onScroll?: () => void;
  onPointerDown?: () => void;
  onMouseLeave?: () => void;
}

export function CommandPaletteResults({
  listRef,
  filteredItems,
  selectedIndex,
  query,
  activeCategory,
  onSelectItem,
  onHoverIndex,
  onResetFilters,
  onWheel,
  onScroll,
  onPointerDown,
  onMouseLeave,
}: CommandPaletteResultsProps) {
  const categoryTotals = new Map<string, number>();
  for (const item of filteredItems) {
    categoryTotals.set(
      item.category,
      (categoryTotals.get(item.category) ?? 0) + 1,
    );
  }

  return (
    <div
      ref={listRef}
      id="command-palette-results"
      role="listbox"
      aria-label="Search results"
      onWheel={onWheel}
      onScroll={onScroll}
      onPointerDown={onPointerDown}
      onMouseLeave={onMouseLeave}
      className="flex-1 overflow-y-auto px-2 pb-3 pt-1 overscroll-contain [scrollbar-gutter:stable]"
    >
      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-border/60 bg-muted/60 text-muted-foreground">
            <SearchX className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-sm font-medium text-foreground">
            No matching results
          </p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground">
            {query.trim()
              ? activeCategory === "All"
                ? `Nothing matched "${query.trim()}". Try a different keyword.`
                : `Nothing in ${activeCategory} matched "${query.trim()}".`
              : `No items available in ${activeCategory}.`}
          </p>
          <button
            type="button"
            tabIndex={-1}
            onMouseDown={(e) => e.preventDefault()}
            onClick={onResetFilters}
            className="mt-4 inline-flex cursor-pointer items-center rounded-full border border-border/70 bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            {activeCategory !== "All" && query.trim()
              ? "Clear search & filter"
              : activeCategory !== "All"
                ? "Show all categories"
                : "Clear search"}
          </button>
        </div>
      ) : (
        <div className="space-y-0.5">
          {filteredItems.map((item, index) => {
            const prevCategory =
              index > 0 ? filteredItems[index - 1]?.category : undefined;
            const showHeading = item.category !== prevCategory;
            const groupCount = categoryTotals.get(item.category) ?? 0;

            return (
              <Fragment key={item.id}>
                {showHeading && (
                  <div
                    role="presentation"
                    className={cn(
                      "sticky top-0 z-10 flex items-center justify-between bg-background/95 px-3 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
                      index === 0 ? "pt-1.5" : "pt-3",
                    )}
                  >
                    <span>{item.category}</span>
                    <span className="font-mono text-[10px] tabular-nums">
                      {groupCount}
                    </span>
                  </div>
                )}
                <CommandPaletteItemRow
                  item={item}
                  index={index}
                  query={query}
                  isSelected={index === selectedIndex}
                  onSelect={() => onSelectItem(item)}
                  onHover={() => onHoverIndex(index)}
                />
              </Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface CommandPaletteHeaderProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  query: string;
  activeItemId?: string;
  onQueryChange: (query: string) => void;
  onClearQuery: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}

export function CommandPaletteHeader({
  inputRef,
  query,
  activeItemId,
  onQueryChange,
  onClearQuery,
  onKeyDown,
}: CommandPaletteHeaderProps) {
  useEffect(() => {
    const focusInput = () => {
      if (inputRef.current && document.activeElement !== inputRef.current) {
        inputRef.current.focus({ preventScroll: true });
      }
    };

    focusInput();
    const rafId = requestAnimationFrame(focusInput);
    const timer1 = setTimeout(focusInput, 30);
    const timer2 = setTimeout(focusInput, 80);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [inputRef]);

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex items-center gap-3 border-b border-border/60 px-4 py-3.5 cursor-text"
    >
      <label htmlFor="command-palette-input" className="sr-only">
        Search commands, projects, and blog posts
      </label>
      <Search
        className="h-4 w-4 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        id="command-palette-input"
        ref={inputRef}
        role="combobox"
        aria-expanded="true"
        value={query}
        aria-label="Search commands, projects, and blog posts"
        aria-activedescendant={
          activeItemId ? `command-item-${activeItemId}` : undefined
        }
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Search pages, projects, posts, or actions..."
        className="w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
        aria-autocomplete="list"
        aria-controls="command-palette-results"
        autoComplete="off"
        spellCheck={false}
      />
      {query.length > 0 && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Clear search"
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.stopPropagation();
            onClearQuery();
            inputRef.current?.focus({ preventScroll: true });
          }}
          className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
      <kbd
        aria-hidden="true"
        className="hidden h-5 shrink-0 items-center rounded-md border border-border/80 bg-muted/60 px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex"
      >
        ESC
      </kbd>
    </div>
  );
}
