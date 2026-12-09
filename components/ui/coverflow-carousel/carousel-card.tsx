"use client";

import React from "react";
import { ChevronLeft, ChevronRight, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";

export const MAX_VISIBILITY = 2;

export const CarouselCard = React.memo(
  ({
    src,
    index,
    active,
    total,
    onClick,
    isDragging,
    className,
  }: {
    src: string;
    index: number;
    active: number;
    total: number;
    onClick: (index: number) => void;
    isDragging?: boolean;
    className?: string;
  }) => {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const offset = -diff / 3;
    const absOffset = Math.abs(diff) / 3;
    const direction = Math.sign(-diff);
    const isActive = Math.abs(diff) < 0.5;

    const style = {
      "--active": isActive ? 1 : 0,
      "--offset": offset,
      "--direction": direction,
      "--abs-offset": absOffset,
      transform: `
            rotateY(calc(var(--offset) * 50deg))
            scaleY(calc(1 + var(--abs-offset) * -0.4))
            translateZ(calc(var(--abs-offset) * -30rem))
            translateX(calc(var(--direction) * -5rem))
        `,
      filter: `blur(calc(var(--abs-offset) * 1rem))`,
      opacity: Math.abs(diff) >= MAX_VISIBILITY ? 0 : 1,
      zIndex: isActive ? 10 : 10 - Math.abs(diff),
      willChange: isDragging ? "transform, opacity, filter" : "auto",
    } as React.CSSProperties;

    return (
      <div
        className={cn(
          "absolute w-[260px] xl:w-[320px] aspect-[1320/2868] ease-out cursor-pointer touch-manipulation select-none outline-none focus-visible:ring-2 focus-visible:ring-primary [container-type:inline-size]",
          className,
          isDragging
            ? "transition-none"
            : "transition-[transform,opacity,filter] duration-700",
        )}
        style={style}
        onClick={() => onClick(index)}
        role="button"
        tabIndex={isActive ? 0 : -1}
        aria-label={`View slide ${index + 1}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onClick(index);
        }}
      >
        {/* iPhone Pro Max Chassis: Grade-5 brushed titanium frame with micro-bezel */}
        <div className="relative w-full h-full rounded-[13cqw] bg-linear-to-b from-[#2e2e32] via-[#1c1c1f] to-[#161618] p-[0.7cqw] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.08)]">
          {/* Titanium chamfer outer edge reflection */}
          <div className="absolute inset-0 rounded-[13cqw] border-[0.4cqw] border-white/[0.07] pointer-events-none z-10" />
          {/* All-screen OLED display viewport */}
          <div className="relative w-full h-full bg-black rounded-[12.3cqw] overflow-hidden border border-black/40 shadow-inner">
            <Image
              src={src}
              alt={`Slide ${index + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 320px"
              loading={isActive ? "eager" : "lazy"}
              priority={isActive}
              draggable={false}
            />
            <div
              className="absolute inset-0 bg-black transition-opacity duration-700 pointer-events-none"
              style={{ opacity: isActive ? 0 : 0.4 }}
            />
          </div>
        </div>
      </div>
    );
  },
);
CarouselCard.displayName = "CarouselCard";

export const NavigationButton = ({
  direction,
  onClick,
  haptic,
}: {
  direction: "left" | "right";
  onClick: () => void;
  haptic: { trigger: ReturnType<typeof useMobileHaptics>["trigger"] };
}) => {
  const isLeft = direction === "left";
  return (
    <button
      type="button"
      className={cn(
        "absolute z-50 h-12 w-12 flex items-center justify-center rounded-full shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/60 bg-background/60 border border-border/40 text-foreground hover:bg-background/80 transition-[background-color,transform] hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background touch-manipulation select-none opacity-100 visible",
        isLeft
          ? "left-4 xl:left-[calc(50%-250px)]"
          : "right-4 xl:right-[calc(50%-250px)]",
      )}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        haptic.trigger("selection");
        onClick();
      }}
      aria-label={isLeft ? "Previous slide" : "Next slide"}
    >
      {isLeft ? (
        <ChevronLeft className="w-8 h-8" />
      ) : (
        <ChevronRight className="w-8 h-8" />
      )}
    </button>
  );
};

export const ThemeToggle = ({
  currentTheme,
  toggleTheme,
}: {
  currentTheme: string;
  toggleTheme: (e: React.MouseEvent) => void;
}) => (
  <div className="absolute bottom-4 left-4 xl:left-auto xl:right-4 z-50 flex flex-col items-center gap-2">
    <Badge
      variant="outline"
      shape="pill"
      className="bg-transparent border-none text-muted-foreground pointer-events-none select-none shadow-none"
    >
      App Theme
    </Badge>
    <button
      type="button"
      onClick={toggleTheme}
      className="flex items-center p-1 rounded-full shadow-lg backdrop-blur bg-background/60 border border-border/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background hover:bg-background/80 transition-colors"
      aria-label="Toggle image theme"
      style={
        { viewTransitionName: "theme-toggle-button" } as React.CSSProperties
      }
    >
      <div
        className={cn(
          "h-8 w-8 rounded-full flex items-center justify-center transition-[background-color,color,box-shadow,transform] duration-300",
          currentTheme === "light"
            ? "bg-primary text-primary-foreground shadow-sm scale-110"
            : "text-muted-foreground",
        )}
      >
        <Sun className="w-4 h-4" />
      </div>
      <div
        className={cn(
          "h-8 w-8 rounded-full flex items-center justify-center transition-[background-color,color,box-shadow,transform] duration-300",
          currentTheme === "dark"
            ? "bg-primary text-primary-foreground shadow-sm scale-110"
            : "text-muted-foreground",
        )}
      >
        <Moon className="w-4 h-4" />
      </div>
    </button>
  </div>
);
