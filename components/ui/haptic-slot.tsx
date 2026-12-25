"use client";

import type { ComponentPropsWithoutRef, MouseEvent, ReactElement } from "react";
import { Slot } from "@radix-ui/react-slot";
import type { HapticInput, TriggerOptions } from "web-haptics";
import { triggerMobileHaptic } from "@/lib/haptics";

interface HapticSlotProps extends ComponentPropsWithoutRef<typeof Slot> {
  haptic?: HapticInput;
  options?: TriggerOptions;
  children: ReactElement;
}

/**
 * Lightweight client wrapper that attaches mobile haptic feedback to links or
 * buttons inside Server Components while forwarding all Slot props (`className`,
 * `ref`, ARIA attributes) so nested `<Button asChild>` styling stays intact.
 */
export function HapticSlot({
  haptic = "light",
  options,
  onClick,
  children,
  ...props
}: HapticSlotProps) {
  return (
    <Slot
      {...props}
      onClick={(event: MouseEvent<HTMLElement>) => {
        triggerMobileHaptic(haptic, options);
        onClick?.(event);
      }}
    >
      {children}
    </Slot>
  );
}
