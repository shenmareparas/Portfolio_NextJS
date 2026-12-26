import type React from "react";

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenShortcuts?: () => void;
}

export interface PaletteItem {
  id: string;
  category: "Navigation" | "Projects" | "Blog" | "Actions";
  title: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  keywords?: string[];
  onSelect: () => void;
}
