"use client";

import React from "react";
import Image from "next/image";
import { GalleryItem } from "@/types/project";
import { cn } from "@/lib/utils";
import { SLOT_STYLE, STRIP_ANIM_MS } from "./lightbox-reducer";

interface LightboxStripProps {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  imgWrapperRef: React.RefObject<HTMLDivElement | null>;
  scale: number;
  position: { x: number; y: number };
  isInteracting: boolean;
  dismissY: number;
  dismissProgress: number;
  stripOffset: number;
  isStripAnimating: boolean;
  images: GalleryItem[];
  activeIdx: number;
  prevIdx: number;
  nextIdx: number;
  count: number;
  title: string;
  getImageSrc: (item: GalleryItem) => string;
  onImageDoubleClick: (e: React.MouseEvent) => void;
}

export function LightboxStrip({
  viewportRef,
  imgWrapperRef,
  scale,
  position,
  isInteracting,
  dismissY,
  dismissProgress,
  stripOffset,
  isStripAnimating,
  images,
  activeIdx,
  prevIdx,
  nextIdx,
  count,
  title,
  getImageSrc,
  onImageDoubleClick,
}: LightboxStripProps) {
  const imgClass =
    "max-w-[95vw] max-h-[90vh] w-auto h-auto object-contain rounded-xl shadow-2xl pointer-events-none select-none";
  const slotClass =
    "flex-shrink-0 h-full flex items-center justify-center p-2 sm:p-4 md:p-8";

  return (
    <div
      ref={viewportRef}
      className={cn(
        "w-full h-full overflow-hidden touch-none",
        scale > 1
          ? isInteracting
            ? "cursor-grabbing"
            : "cursor-grab"
          : "cursor-default",
      )}
      style={{
        transform: `translateY(${dismissY}px) scale(${1 - dismissProgress * 0.06})`,
        transformOrigin: "center center",
        transition: isInteracting
          ? "none"
          : "transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
        willChange: isInteracting ? "transform" : "auto",
      }}
    >
      <div
        className="flex h-full"
        style={{
          width: "300%",
          transform: `translateX(calc(-100% / 3 + ${stripOffset}px))`,
          transition: isStripAnimating
            ? `transform ${STRIP_ANIM_MS}ms cubic-bezier(0.25, 1, 0.5, 1)`
            : "none",
          willChange: isStripAnimating ? "transform" : "auto",
        }}
      >
        <div className={slotClass} style={SLOT_STYLE}>
          {count > 1 && (
            <Image
              src={getImageSrc(images[prevIdx])}
              alt={`${title} screenshot ${prevIdx + 1}`}
              width={2560}
              height={1440}
              sizes="95vw"
              className={imgClass}
              loading="eager"
              draggable={false}
            />
          )}
        </div>

        <div className={slotClass} style={SLOT_STYLE}>
          <div
            ref={imgWrapperRef}
            onDoubleClick={onImageDoubleClick}
            className={cn(
              "relative max-w-[95vw] max-h-[90vh] flex items-center justify-center select-none pointer-events-auto",
              scale > 1
                ? "cursor-grab active:cursor-grabbing"
                : "cursor-zoom-in",
            )}
            style={{
              transform: `translate3d(${position.x}px,${position.y}px,0) scale(${scale})`,
              transformOrigin: "center center",
              willChange: isInteracting ? "transform" : "auto",
              transition: isInteracting
                ? "none"
                : "transform 0.24s cubic-bezier(0.25, 1, 0.5, 1)",
            }}
          >
            <Image
              src={getImageSrc(images[activeIdx])}
              alt={`${title} screenshot ${activeIdx + 1}`}
              width={2560}
              height={1440}
              sizes="95vw"
              className={imgClass}
              priority
              draggable={false}
            />
          </div>
        </div>

        <div className={slotClass} style={SLOT_STYLE}>
          {count > 1 && (
            <Image
              src={getImageSrc(images[nextIdx])}
              alt={`${title} screenshot ${nextIdx + 1}`}
              width={2560}
              height={1440}
              sizes="95vw"
              className={imgClass}
              loading="eager"
              draggable={false}
            />
          )}
        </div>
      </div>
    </div>
  );
}
