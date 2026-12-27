"use client";

import { cn } from "@/lib/utils";
import { PALETTE_CATEGORY_FILTERS, PaletteCategoryFilter } from "./types";

interface CommandPaletteFilterBarProps {
  activeCategory: PaletteCategoryFilter;
  counts: Record<PaletteCategoryFilter, number>;
  onSelectCategory: (category: PaletteCategoryFilter) => void;
}

export function CommandPaletteFilterBar({
  activeCategory,
  counts,
  onSelectCategory,
}: CommandPaletteFilterBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter results by category"
      className="flex items-center gap-1.5 overflow-x-auto border-b border-border/50 px-4 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {PALETTE_CATEGORY_FILTERS.map((category) => {
        const isActive = activeCategory === category;
        const count = counts[category];
        const isEmpty = count === 0 && category !== "All";

        return (
          <button
            key={category}
            type="button"
            role="tab"
            tabIndex={-1}
            aria-selected={isActive}
            onMouseDown={(e) => {
              // Keep focus inside the command palette search input
              e.preventDefault();
            }}
            onClick={() => onSelectCategory(category)}
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-none transition-[background-color,border-color,color,opacity] duration-150",
              isActive
                ? "border-border/80 bg-foreground text-background"
                : "border-border/50 bg-muted/40 text-muted-foreground hover:border-border hover:bg-muted/80 hover:text-foreground",
              isEmpty && !isActive && "opacity-60",
            )}
          >
            <span>{category}</span>
            <span
              className={cn(
                "tabular-nums text-[10px]",
                isActive ? "text-background/80" : "text-muted-foreground",
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
