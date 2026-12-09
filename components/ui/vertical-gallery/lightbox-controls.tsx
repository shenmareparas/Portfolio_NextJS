"use client";

import React from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import { MIN_SCALE, MAX_SCALE } from "./lightbox-reducer";

interface LightboxControlsProps {
  scale: number;
  imagesCount: number;
  selectedIdx: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxControls({
  scale,
  imagesCount,
  selectedIdx,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onClose,
  onPrev,
  onNext,
}: LightboxControlsProps) {
  return (
    <>
      <header
        className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 flex items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-full bg-zinc-900/90 backdrop-blur-md border border-white/20 shadow-2xl pointer-events-auto max-w-[calc(100vw-1.5rem)]"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label="Image zoom and dialog controls"
      >
        <button
          type="button"
          onClick={onZoomOut}
          onPointerDown={(e) => e.stopPropagation()}
          disabled={scale <= MIN_SCALE}
          className="min-w-10 min-h-10 sm:min-w-9 sm:min-h-9 p-2 rounded-full text-white/80 hover:text-white active:bg-white/20 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white touch-manipulation"
          aria-label="Zoom out"
          title="Zoom out (-)"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onResetZoom}
          onPointerDown={(e) => e.stopPropagation()}
          className="min-h-10 sm:min-h-9 px-2.5 sm:px-3 py-1 rounded-full text-xs font-semibold text-white/90 active:bg-white/20 hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-1 sm:gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white touch-manipulation tabular-nums"
          aria-label="Reset zoom to 100%"
          title="Reset zoom (0)"
        >
          <span>{Math.round(scale * 100)}%</span>
          {scale !== 1 && (
            <RotateCcw className="w-3.5 h-3.5 sm:w-3 sm:h-3 text-white/70" />
          )}
        </button>

        <button
          type="button"
          onClick={onZoomIn}
          onPointerDown={(e) => e.stopPropagation()}
          disabled={scale >= MAX_SCALE}
          className="min-w-10 min-h-10 sm:min-w-9 sm:min-h-9 p-2 rounded-full text-white/80 hover:text-white active:bg-white/20 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white touch-manipulation"
          aria-label="Zoom in"
          title="Zoom in (+)"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <div className="w-px h-4 bg-white/20 mx-0.5" />

        <button
          type="button"
          onClick={onClose}
          onPointerDown={(e) => e.stopPropagation()}
          className="min-w-10 min-h-10 sm:min-w-9 sm:min-h-9 p-2 rounded-full text-white/80 hover:text-white active:bg-white/20 hover:bg-white/15 transition-colors cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white touch-manipulation"
          aria-label="Close full screen view"
          title="Close (Esc)"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      {imagesCount > 1 && scale === 1 && (
        <>
          <button
            type="button"
            onClick={onPrev}
            onPointerDown={(e) => e.stopPropagation()}
            className="fixed left-2 sm:left-4 top-1/2 -translate-y-1/2 z-50 p-2.5 sm:p-3 rounded-full bg-zinc-900/90 hover:bg-zinc-800 active:bg-zinc-700 text-white transition-colors duration-200 cursor-pointer border border-white/20 shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white pointer-events-auto touch-manipulation"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            type="button"
            onClick={onNext}
            onPointerDown={(e) => e.stopPropagation()}
            className="fixed right-2 sm:right-4 top-1/2 -translate-y-1/2 z-50 p-2.5 sm:p-3 rounded-full bg-zinc-900/90 hover:bg-zinc-800 active:bg-zinc-700 text-white transition-colors duration-200 cursor-pointer border border-white/20 shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white pointer-events-auto touch-manipulation"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-3.5 sm:px-4 py-1.5 rounded-full bg-zinc-900/90 text-white/90 text-xs font-semibold tracking-wider backdrop-blur-md border border-white/20 shadow-lg select-none pointer-events-none tabular-nums">
            {selectedIdx + 1} / {imagesCount}
          </div>
        </>
      )}
    </>
  );
}
