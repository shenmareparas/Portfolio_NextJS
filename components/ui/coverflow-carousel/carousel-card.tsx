"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types/project";

const MAX_VISIBILITY = 2;

interface CarouselCardProps {
  item: GalleryItem;
  forcedTheme: "light" | "dark" | null;
  alt?: string;
  label?: string;
  index: number;
  active: number;
  total: number;
  onClick: (index: number) => void;
  isDragging: boolean;
  reducedMotion: boolean;
  className?: string;
}

function getSignedDiff(index: number, active: number, total: number): number {
  let diff = index - active;
  if (total > 2) {
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
  }
  return diff;
}

function getSlideLayout(
  index: number,
  active: number,
  total: number,
  reducedMotion: boolean,
  isDragging: boolean,
) {
  const diff = getSignedDiff(index, active, total);
  const absDiff = Math.abs(diff);
  const isActive = absDiff < 0.5;
  const isVisible = total === 2 ? absDiff <= 1.25 : absDiff < MAX_VISIBILITY;

  const clampedDiff = Math.max(-MAX_VISIBILITY, Math.min(MAX_VISIBILITY, diff));
  const offset = -clampedDiff / 3;
  const absOffset = Math.abs(clampedDiff) / 3;

  const transform = reducedMotion
    ? isActive
      ? "translate3d(0, 0, 0) scale(1)"
      : "translate3d(0, 0, 0) scale(0.96)"
    : total === 2
      ? `translate3d(${(clampedDiff * 56).toFixed(1)}%, 0, ${(-absDiff * 140).toFixed(0)}px) rotateY(${(-clampedDiff * 18).toFixed(1)}deg) scale(${(1 - absDiff * 0.14).toFixed(3)})`
      : `rotateY(${(offset * 46).toFixed(2)}deg) scale(${(1 - absOffset * 0.34).toFixed(3)}) translateZ(${(-absOffset * 320).toFixed(1)}px) translateX(${(clampedDiff * 64).toFixed(1)}px)`;

  const opacity = reducedMotion
    ? isActive
      ? 1
      : 0
    : !isVisible
      ? 0
      : isActive
        ? 1
        : Math.max(0.38, 1 - absDiff * 0.38);

  const style: React.CSSProperties = {
    transform,
    opacity,
    zIndex: Math.round(100 - absDiff * 10),
    pointerEvents: (reducedMotion ? isActive : isVisible) ? "auto" : "none",
    willChange: isDragging ? "transform, opacity" : undefined,
  };

  return { isActive, style };
}

// Keep the image subtree stable while the drag offset changes every frame.
const SlideImage = React.memo(function SlideImage({
  item,
  forcedTheme,
  alt,
  isActive,
}: Pick<CarouselCardProps, "item" | "forcedTheme"> & {
  alt: string;
  isActive: boolean;
}) {
  const isThemed = typeof item !== "string";

  const lightClass =
    forcedTheme === null
      ? "opacity-100 dark:opacity-0"
      : forcedTheme === "dark"
        ? "opacity-0 transition-opacity duration-300 ease-out"
        : "opacity-100 transition-opacity duration-300 ease-out";
  const darkClass =
    forcedTheme === null
      ? "opacity-0 dark:opacity-100"
      : forcedTheme === "dark"
        ? "opacity-100 transition-opacity duration-300 ease-out"
        : "opacity-0 transition-opacity duration-300 ease-out";

  return isThemed ? (
    <>
      <Image
        src={item.light}
        alt={alt}
        fill
        sizes="(max-width: 640px) 260px, (max-width: 1280px) 320px, 380px"
        loading={isActive ? "eager" : "lazy"}
        draggable={false}
        className={cn("object-cover", lightClass)}
      />
      <Image
        src={item.dark}
        alt=""
        aria-hidden="true"
        fill
        sizes="(max-width: 640px) 260px, (max-width: 1280px) 320px, 380px"
        loading={isActive ? "eager" : "lazy"}
        draggable={false}
        className={cn("object-cover", darkClass)}
      />
    </>
  ) : (
    <Image
      src={item}
      alt={alt}
      fill
      sizes="(max-width: 640px) 260px, (max-width: 1280px) 320px, 380px"
      loading={isActive ? "eager" : "lazy"}
      draggable={false}
      className="object-cover"
    />
  );
});

export const CarouselCard = React.memo(
  ({
    item,
    forcedTheme,
    alt,
    label,
    index,
    active,
    total,
    onClick,
    isDragging,
    reducedMotion,
    className,
  }: CarouselCardProps) => {
    const { isActive, style } = getSlideLayout(
      index,
      active,
      total,
      reducedMotion,
      isDragging,
    );
    return (
      <div
        role="button"
        tabIndex={isActive ? 0 : -1}
        aria-label={
          label
            ? `View ${label} (slide ${index + 1} of ${total})`
            : `View slide ${index + 1} of ${total}`
        }
        aria-current={isActive ? "true" : undefined}
        onClick={() => onClick(index)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick(index);
          }
        }}
        style={style}
        className={cn(
          "absolute w-[255px] sm:w-[290px] md:w-[315px] xl:w-auto xl:h-[96%] aspect-[1320/2868] cursor-pointer touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-[13cqw] [container-type:inline-size]",
          isDragging
            ? "transition-none"
            : "transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          className,
        )}
      >
        {/* Titanium phone chassis */}
        <div
          className={cn(
            "relative w-full h-full rounded-[13cqw] bg-linear-to-b from-[#343438] via-[#1c1c1f] to-[#141416] p-[0.8cqw] transition-shadow duration-300",
            isActive
              ? "shadow-[0_18px_36px_-16px_rgba(0,0,0,0.22),0_4px_12px_-4px_rgba(0,0,0,0.08)] dark:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)]"
              : "shadow-[0_10px_24px_-14px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.5)]",
          )}
        >
          {/* Outer chamfer highlight */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[13cqw] border-[0.4cqw] border-white/[0.08] pointer-events-none z-10"
          />
          {/* Screen viewport */}
          <div className="relative w-full h-full bg-black rounded-[12.2cqw] overflow-hidden border border-black/50 shadow-inner">
            <SlideImage
              item={item}
              forcedTheme={forcedTheme}
              alt={alt ?? `Slide ${index + 1}`}
              isActive={isActive}
            />
            {/* Subtle dimming scrim on non-active cards */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-300"
              style={{ opacity: isActive ? 0 : 0.28 }}
            />
          </div>
        </div>
      </div>
    );
  },
);

CarouselCard.displayName = "CarouselCard";
