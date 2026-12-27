import type React from "react";

export type PaletteCategory = "Navigation" | "Projects" | "Blog" | "Actions";

export type PaletteCategoryFilter = "All" | PaletteCategory;

export type PaletteActionLabel = "Navigate" | "Open" | "Copy" | "Run";

export const PALETTE_CATEGORY_FILTERS: readonly PaletteCategoryFilter[] = [
  "All",
  "Navigation",
  "Projects",
  "Blog",
  "Actions",
] as const;

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenShortcuts?: () => void;
}

export interface PaletteItem {
  id: string;
  category: PaletteCategory;
  title: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  imageSrc?: string;
  gradientColors?: string[];
  badge?: string;
  meta?: string;
  actionLabel?: PaletteActionLabel;
  keywords?: string[];
  onSelect: () => void;
}
