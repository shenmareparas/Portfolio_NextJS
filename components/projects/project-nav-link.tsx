"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { cn } from "@/lib/utils";

interface ProjectNavLinkProps {
  href: string;
  direction: "prev" | "next";
  label: string;
  title: string;
  truncate?: boolean;
  compact?: boolean;
}

export function ProjectNavLink({
  href,
  direction,
  label,
  title,
  truncate = true,
  compact = false,
}: ProjectNavLinkProps) {
  const haptic = useMobileHaptics();
  const isPrev = direction === "prev";

  return (
    <Link
      href={href}
      onClick={() => haptic.trigger("light")}
      className={cn(
        "group flex flex-1 min-w-0 max-w-[48%] flex-col rounded-xl py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        compact ? "gap-1" : "gap-1.5 sm:gap-2",
        isPrev ? "items-start text-left" : "items-end text-right",
      )}
    >
      <span
        className={cn(
          "flex items-center gap-1.5 whitespace-nowrap font-semibold uppercase tracking-wider text-muted-foreground",
          compact ? "text-[10px]" : "text-[10px] sm:text-xs sm:gap-2",
        )}
      >
        {isPrev && (
          <ArrowLeft
            className="h-3 w-3 transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
        )}
        {label}
        {!isPrev && (
          <ArrowRight
            className="h-3 w-3 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        )}
      </span>
      <span
        className={cn(
          "w-full font-semibold transition-colors group-hover:text-primary",
          compact ? "text-sm sm:text-base" : "text-sm sm:text-xl font-bold",
          truncate &&
            (compact ? "line-clamp-1" : "line-clamp-2 sm:line-clamp-1"),
        )}
      >
        {title}
      </span>
    </Link>
  );
}
