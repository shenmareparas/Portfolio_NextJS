"use client";

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";

interface ScrollHintProps {
  /** Short label shown above the bouncing chevron. */
  label?: string;
  /** Element ID to smoothly scroll into view when clicked. */
  targetId?: string;
  /** Accessible label for the interactive button. */
  ariaLabel?: string;
  /** Additional classes applied to the inner control or container. */
  className?: string;
}

export function ScrollHint({
  label = "Scroll",
  targetId,
  ariaLabel,
  className,
}: ScrollHintProps) {
  const { trigger: triggerHaptic } = useMobileHaptics();
  const { scrollToTarget } = useSmoothScroll();

  const content = (
    <>
      <span>{label}</span>
      <ChevronDown
        className="h-4 w-4 animate-bounce motion-reduce:animate-none"
        aria-hidden="true"
      />
    </>
  );

  const baseClassName =
    "flex flex-col items-center gap-0.5 rounded-full px-3 py-1 text-[11px] font-medium tracking-wider text-muted-foreground";

  if (!targetId) {
    return (
      <div aria-hidden="true" className={cn(baseClassName, className)}>
        {content}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        triggerHaptic("light");
        scrollToTarget(targetId, { duration: 1.1 });
      }}
      aria-label={ariaLabel ?? `${label} down`}
      className={cn(
        baseClassName,
        "transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className,
      )}
    >
      {content}
    </button>
  );
}
