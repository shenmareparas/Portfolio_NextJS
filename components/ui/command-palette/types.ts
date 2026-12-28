import type { CommandIndex } from "@/types/command-index";
import type React from "react";

type PaletteCategory = "Navigation" | "Projects" | "Blog" | "Actions";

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
  index: CommandIndex | null | undefined;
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
  actionLabel?: PaletteActionLabel;
  keywords?: string[];
  onSelect: () => void;
}
