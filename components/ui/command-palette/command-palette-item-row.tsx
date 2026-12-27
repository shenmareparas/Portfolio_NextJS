"use client";

import { useState } from "react";
import Image from "next/image";
import { CornerDownLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { PaletteItem } from "./types";

interface ItemRowProps {
  item: PaletteItem;
  index: number;
  query: string;
  isSelected: boolean;
  onSelect: () => void;
  onHover: () => void;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;

  const lowerText = text.toLowerCase();
  const lowerQuery = trimmed.toLowerCase();
  const matchIdx = lowerText.indexOf(lowerQuery);
  if (matchIdx === -1) return text;

  return (
    <>
      {text.slice(0, matchIdx)}
      <mark className="rounded-[3px] bg-foreground/12 px-0.5 text-foreground dark:bg-foreground/20">
        {text.slice(matchIdx, matchIdx + trimmed.length)}
      </mark>
      {text.slice(matchIdx + trimmed.length)}
    </>
  );
}

function buildSwatchStyle(colors: string[]): React.CSSProperties {
  const c0 = colors[0] ?? "#1e3fd8";
  const c2 = colors[2] ?? "#a5d8ff";
  const c3 = colors[3] ?? "#38bdf8";

  return {
    backgroundImage: `radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(135deg, ${c0} 0%, ${c3} 58%, ${c2} 100%)`,
    backgroundSize: "6px 6px, 100% 100%",
  };
}

function ItemLeadingTile({
  item,
  isSelected,
}: {
  item: PaletteItem;
  isSelected: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = item.icon;

  if (item.imageSrc && !imageFailed) {
    const isSvg = item.imageSrc.endsWith(".svg");
    return (
      <div
        className={cn(
          "relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/60 bg-muted/40",
          isSvg && "p-1.5",
        )}
      >
        <Image
          src={item.imageSrc}
          alt=""
          width={36}
          height={36}
          loading="eager"
          decoding="sync"
          unoptimized={isSvg}
          onError={() => setImageFailed(true)}
          className={cn(
            "h-full w-full",
            isSvg ? "object-contain" : "object-cover",
          )}
        />
      </div>
    );
  }

  if (item.gradientColors && item.gradientColors.length > 0) {
    return (
      <div
        aria-hidden="true"
        style={buildSwatchStyle(item.gradientColors)}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/10 text-white shadow-xs dark:border-white/15"
      >
        <Icon className="h-4 w-4 drop-shadow-xs" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150",
        isSelected
          ? "border-border/80 bg-background text-foreground shadow-xs"
          : "border-border/50 bg-muted/60 text-muted-foreground",
      )}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </div>
  );
}

export function CommandPaletteItemRow({
  item,
  index,
  query,
  isSelected,
  onSelect,
  onHover,
}: ItemRowProps) {
  const isShortcutBadge =
    item.category === "Navigation" ||
    item.id === "act-theme" ||
    item.id === "act-shortcuts";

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
        "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left transition-[background-color,border-color] duration-150",
        isSelected
          ? "border-border/70 bg-foreground/[0.06] text-foreground dark:bg-foreground/[0.09]"
          : "border-transparent text-foreground",
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <ItemLeadingTile item={item} isSelected={isSelected} />

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-medium leading-snug text-foreground">
              {highlightMatch(item.title, query)}
            </p>
            {item.meta && (
              <span className="hidden shrink-0 text-[11px] text-muted-foreground sm:inline">
                {item.meta}
              </span>
            )}
          </div>
          {item.subtitle && (
            <p className="truncate text-xs leading-snug text-muted-foreground">
              {highlightMatch(item.subtitle, query)}
            </p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {item.badge &&
          (isShortcutBadge ? (
            <kbd
              aria-hidden="true"
              className={cn(
                "rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider transition-colors duration-150",
                isSelected
                  ? "border-border bg-background text-foreground"
                  : "border-border/70 bg-muted/60 text-muted-foreground",
              )}
            >
              {item.badge}
            </kbd>
          ) : (
            <span
              className={cn(
                "hidden rounded-md border px-1.5 py-0.5 text-[10px] font-medium tracking-wide transition-colors duration-150 sm:inline-flex",
                isSelected
                  ? "border-border bg-background text-foreground"
                  : "border-border/60 bg-muted/50 text-muted-foreground",
              )}
            >
              {item.badge}
            </span>
          ))}
        <span
          aria-hidden="true"
          className={cn(
            "flex h-6 w-6 items-center justify-center rounded-md border border-border/70 bg-background text-foreground transition-opacity duration-150",
            isSelected ? "opacity-100" : "opacity-0",
          )}
        >
          <CornerDownLeft className="h-3 w-3" />
        </span>
      </div>
    </button>
  );
}
