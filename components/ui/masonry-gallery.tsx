"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { GalleryItem } from "@/types/project";
import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { Masonry, type MasonryItem, type MasonryCaptionMode } from "./masonry";
import { EMPTY_SUBSCRIBE } from "./masonry/layout";

interface MasonryGalleryItemMeta {
  alt?: string;
  title?: string;
}

interface MasonryGalleryProps {
  images: GalleryItem[];
  title: string;
  itemMeta?: MasonryGalleryItemMeta[];
  captions?: MasonryCaptionMode;
  className?: string;
}

export function MasonryGallery({
  images,
  title,
  itemMeta,
  captions = "none",
  className,
}: MasonryGalleryProps) {
  const { resolvedTheme } = useTheme();
  const { trigger } = useMobileHaptics();

  const mounted = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const isDark = mounted && resolvedTheme === "dark";

  const items = useMemo<MasonryItem[]>(
    () =>
      images.map((item, idx) => {
        const src =
          typeof item === "string" ? item : isDark ? item.dark : item.light;
        const meta = itemMeta?.[idx];
        return {
          id: `${title}-${idx}`,
          img: src,
          alt: meta?.alt ?? `${title} screenshot ${idx + 1}`,
          title: meta?.title ?? `${title} — Screenshot ${idx + 1}`,
        };
      }),
    [images, isDark, itemMeta, title],
  );

  const handleItemClick = useCallback(() => {
    trigger("medium");
  }, [trigger]);

  if (!images || images.length === 0) return null;

  return (
    <div
      className={cn(
        "w-full h-full xl:overflow-y-auto xl:px-8 xl:py-6",
        className,
      )}
    >
      <Masonry
        items={items}
        columns={1}
        columnWidth={240}
        gap={12}
        radius={12}
        animateFrom="bottom"
        revealOnScroll={false}
        hoverEffect="none"
        focusOnHover={false}
        captions={captions}
        lightbox
        draggable
        onItemClick={handleItemClick}
      />
    </div>
  );
}
