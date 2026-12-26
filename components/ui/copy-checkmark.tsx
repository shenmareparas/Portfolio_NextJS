"use client";

import { m } from "framer-motion";
import { cn } from "@/lib/utils";

export const COPY_EASE = [0.22, 1, 0.36, 1] as const;

interface CopyCheckmarkProps {
  className?: string;
  reduceMotion?: boolean;
  delay?: number;
  duration?: number;
}

export function CopyCheckmark({
  className,
  reduceMotion = false,
  delay = 0.04,
  duration = 0.24,
}: CopyCheckmarkProps) {
  return (
    <m.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-3.5 w-3.5 shrink-0", className)}
      aria-hidden="true"
      initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { scale: 0.7, opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.18, ease: COPY_EASE }}
    >
      <m.path
        d="M5 12.5 L10 17.5 L19 7.5"
        initial={reduceMotion ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: reduceMotion ? 0 : duration,
          delay: reduceMotion ? 0 : delay,
          ease: COPY_EASE,
        }}
      />
    </m.svg>
  );
}
