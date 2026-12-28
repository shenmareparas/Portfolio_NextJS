"use client";

import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { WarmTooltip } from "@/components/ui/warm-tooltip";
import { toggleThemeWithTransition } from "@/lib/theme-transition";

export function ThemeSwitcher({ className }: { className?: string }) {
  const { setTheme } = useTheme();
  const haptic = useMobileHaptics();

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    haptic.trigger("light");
    void toggleThemeWithTransition(setTheme, event.currentTarget);
  };

  return (
    <WarmTooltip content="Theme" shortcut="T" side="bottom" delay={250}>
      <button
        type="button"
        data-theme-toggle=""
        onClick={toggleTheme}
        className={cn(
          "flex items-center justify-center rounded-full p-2 touch-manipulation transition-colors hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className,
        )}
        aria-label="Toggle theme (t)"
      >
        <Sun aria-hidden="true" className="h-5 w-5 dark:hidden" />
        <Moon aria-hidden="true" className="hidden h-5 w-5 dark:block" />
      </button>
    </WarmTooltip>
  );
}
