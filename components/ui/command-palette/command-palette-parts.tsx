"use client";

import { Fragment, useEffect } from "react";
import type React from "react";
import { ArrowRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { PaletteItem } from "./types";

interface ItemRowProps {
  item: PaletteItem;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onHover: () => void;
}

function CommandPaletteItemRow({
  item,
  index,
  isSelected,
  onSelect,
  onHover,
}: ItemRowProps) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      id={`command-item-${item.id}`}
      data-item-index={index}
      role="option"
      tabIndex={-1}
      aria-selected={isSelected}
      onClick={onSelect}
      onMouseMove={onHover}
      className={cn(
        "w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer",
        isSelected ? "bg-primary text-primary-foreground" : "text-foreground",
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg shrink-0",
            isSelected
              ? "bg-primary-foreground/15 text-primary-foreground"
              : "bg-muted text-muted-foreground",
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">{item.title}</p>
          {item.subtitle && (
            <p
              className={cn(
                "text-xs truncate",
                isSelected
                  ? "text-primary-foreground/70"
                  : "text-muted-foreground",
              )}
            >
              {item.subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {item.badge && (
          <span
            className={cn(
              "text-[10px] font-mono px-1.5 py-0.5 rounded border uppercase tracking-wider",
              isSelected
                ? "border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground"
                : "border-border bg-muted text-muted-foreground",
            )}
          >
            {item.badge}
          </span>
        )}
        <ArrowRight
          className={cn(
            "h-3.5 w-3.5 opacity-0 transition-opacity",
            isSelected && "opacity-100",
          )}
        />
      </div>
    </button>
  );
}

export function CommandPaletteFooter({
  onOpenShortcuts,
}: {
  onOpenShortcuts?: () => void;
}) {
  return (
    <div className="flex items-center justify-between border-t border-border bg-muted/40 px-4 py-2.5 text-[11px] text-muted-foreground">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1">
          <kbd className="font-mono px-1 py-0.2 rounded border border-border bg-background">
            ↑
          </kbd>
          <kbd className="font-mono px-1 py-0.2 rounded border border-border bg-background">
            ↓
          </kbd>{" "}
          Navigate
        </span>
        <span className="flex items-center gap-1">
          <kbd className="font-mono px-1.5 py-0.2 rounded border border-border bg-background">
            ↵
          </kbd>{" "}
          Select
        </span>
      </div>
      <button
        type="button"
        tabIndex={-1}
        onClick={onOpenShortcuts}
        className="flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
      >
        <kbd className="font-mono px-1 py-0.2 rounded border border-border bg-background">
          ?
        </kbd>{" "}
        All Shortcuts
      </button>
    </div>
  );
}

interface CommandPaletteResultsProps {
  listRef: React.RefObject<HTMLDivElement | null>;
  filteredItems: PaletteItem[];
  selectedIndex: number;
  query: string;
  onSelectItem: (item: PaletteItem) => void;
  onHoverIndex: (index: number) => void;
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
  onSelectItem,
  onHoverIndex,
  onWheel,
  onScroll,
  onPointerDown,
  onMouseLeave,
}: CommandPaletteResultsProps) {
  return (
    <div
      ref={listRef}
      id="command-palette-results"
      role="listbox"
      onWheel={onWheel}
      onScroll={onScroll}
      onPointerDown={onPointerDown}
      onMouseLeave={onMouseLeave}
      className="flex-1 overflow-y-auto p-2 space-y-1 overscroll-contain"
    >
      {filteredItems.length === 0 ? (
        <div className="py-12 text-center text-sm text-muted-foreground">
          No matching results found for &ldquo;{query}&rdquo;
        </div>
      ) : (
        filteredItems.map((item, index) => {
          const prevCategory =
            index > 0 ? filteredItems[index - 1]?.category : undefined;
          const showHeading = item.category !== prevCategory;
          return (
            <Fragment key={item.id}>
              {showHeading && (
                <div
                  role="presentation"
                  className={cn(
                    "px-3 pb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
                    index === 0 ? "pt-1" : "pt-3",
                  )}
                >
                  {item.category}
                </div>
              )}
              <CommandPaletteItemRow
                item={item}
                index={index}
                isSelected={index === selectedIndex}
                onSelect={() => onSelectItem(item)}
                onHover={() => onHoverIndex(index)}
              />
            </Fragment>
          );
        })
      )}
    </div>
  );
}

interface CommandPaletteHeaderProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  query: string;
  activeItemId?: string;
  onQueryChange: (query: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}

export function CommandPaletteHeader({
  inputRef,
  query,
  activeItemId,
  onQueryChange,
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
      className="flex items-center gap-3 border-b border-border px-4 py-3.5 cursor-text"
    >
      <label htmlFor="command-palette-input" className="sr-only">
        Search commands, projects, and blog posts
      </label>
      <Search
        className="h-5 w-5 text-muted-foreground shrink-0"
        aria-hidden="true"
      />
      <input
        id="command-palette-input"
        ref={inputRef}
        value={query}
        aria-label="Search commands, projects, and blog posts"
        aria-activedescendant={
          activeItemId ? `command-item-${activeItemId}` : undefined
        }
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Type a command or search..."
        className="w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
        aria-autocomplete="list"
        aria-controls="command-palette-results"
      />
      <kbd className="hidden sm:inline-flex h-5 items-center rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
        ESC
      </kbd>
    </div>
  );
}
