"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { WarmTooltip } from "@/components/ui/warm-tooltip";

export function ThemeSwitcher({ className }: { className?: string }) {
  const { setTheme, resolvedTheme } = useTheme();
  const haptic = useMobileHaptics();

  const toggleTheme = () => {
    haptic.trigger("light");
    const newTheme = resolvedTheme === "dark" ? "light" : "dark";

    if (!document.startViewTransition) {
      setTheme(newTheme);
      return;
    }

    const transition = document.startViewTransition(() => {
      setTheme(newTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)"],
        },
        {
          duration: 500,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  return (
    <WarmTooltip content="Theme" shortcut="T" side="bottom" delay={250}>
      <button
        type="button"
        onClick={toggleTheme}
        className={cn(
          "flex items-center justify-center rounded-full p-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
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
