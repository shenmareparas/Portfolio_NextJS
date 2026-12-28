"use client";

import { m, useReducedMotion } from "framer-motion";
import { LayoutGrid, List } from "lucide-react";
import { triggerMobileHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

type ViewMode = "grid" | "list";

interface ViewModeToggleProps {
  layoutId: string;
  label: string;
  value: ViewMode;
  onChange: (value: ViewMode) => void;
}

const OPTIONS = [
  { mode: "grid" as const, label: "Grid", ariaLabel: "Grid view" },
  { mode: "list" as const, label: "List", ariaLabel: "List view" },
];

const PILL_SPRING = {
  type: "spring",
  stiffness: 460,
  damping: 36,
} as const;

export function ViewModeToggle({
  layoutId,
  label,
  value,
  onChange,
}: ViewModeToggleProps) {
  const reduce = Boolean(useReducedMotion());

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex h-10 items-center rounded-xl border border-border/70 bg-muted/40 p-1"
    >
      {OPTIONS.map((option) => {
        const isActive = value === option.mode;
        const Icon = option.mode === "grid" ? LayoutGrid : List;

        return (
          <button
            key={option.mode}
            type="button"
            aria-pressed={isActive}
            aria-label={option.ariaLabel}
            onClick={() => {
              if (option.mode === value) return;
              triggerMobileHaptic("selection");
              onChange(option.mode);
            }}
            className={cn(
              "relative inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {isActive && (
              <m.span
                layoutId={layoutId}
                aria-hidden="true"
                transition={reduce ? { duration: 0 } : PILL_SPRING}
                className="absolute inset-0 rounded-lg bg-background shadow-sm"
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
            <span className="relative z-10 hidden sm:inline">
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
