"use client";

import React, { useState, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useTheme } from "next-themes";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { GalleryItem } from "@/types/project";
import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import {
  emptySubscribe,
  getGalleryItemKey,
} from "./vertical-gallery/lightbox-reducer";
import { LightboxModal } from "./vertical-gallery/lightbox-modal";

interface VerticalGalleryProps {
  images: GalleryItem[];
  title: string;
  className?: string;
}

export function VerticalGallery({
  images,
  title,
  className,
}: VerticalGalleryProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const { resolvedTheme } = useTheme();
  const { trigger } = useMobileHaptics();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isDark = mounted && resolvedTheme === "dark";

  const getImageUrl = useCallback(
    (item: GalleryItem) => {
      if (typeof item === "string") return item;
      return isDark ? item.dark : item.light;
    },
    [isDark],
  );

  const handleOpen = useCallback(
    (idx: number) => {
      setSelectedIdx(idx);
      trigger("selection");
    },
    [trigger],
  );

  const handleClose = useCallback(() => {
    setSelectedIdx(null);
    trigger("selection");
  }, [trigger]);

  if (!images || images.length === 0) return null;

  return (
    <>
      <div
        className={cn(
          "w-full h-full xl:overflow-y-auto xl:px-8 xl:py-6 space-y-6 md:space-y-8",
          className,
        )}
      >
        {images.map((item, idx) => {
          const src = getImageUrl(item);
          const itemKey = getGalleryItemKey(item, idx);
          return (
            <m.button
              type="button"
              key={itemKey}
              onClick={() => handleOpen(idx)}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
              className="group relative w-full text-left rounded-2xl overflow-hidden border border-border/40 bg-zinc-900/5 dark:bg-zinc-900/40 transition-shadow duration-300 hover:shadow-xl dark:hover:shadow-2xl cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary block"
              aria-label={`Open ${title} screenshot ${idx + 1} in full screen`}
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 pointer-events-none z-20">
                <div className="absolute inset-0 border-2 border-primary rounded-2xl opacity-40" />
                <div className="absolute inset-0 bg-primary opacity-[0.03] rounded-2xl" />
              </div>
              <div className="relative w-full rounded-2xl bg-muted/20">
                <Image
                  src={src}
                  alt={`${title} screenshot ${idx + 1}`}
                  width={1920}
                  height={1080}
                  sizes="(max-width: 1280px) 100vw, 50vw"
                  className="w-full h-auto object-contain rounded-2xl"
                  loading={idx <= 1 ? "eager" : "lazy"}
                  priority={idx <= 1}
                />
              </div>
            </m.button>
          );
        })}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence mode="wait">
            {selectedIdx !== null && (
              <LightboxModal
                images={images}
                initialIdx={selectedIdx}
                title={title}
                isDark={isDark}
                onClose={handleClose}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
