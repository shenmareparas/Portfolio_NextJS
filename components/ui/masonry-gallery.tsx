"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { GalleryItem } from "@/types/project";
import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { Masonry, type MasonryItem } from "./masonry";
import { EMPTY_SUBSCRIBE } from "./masonry/layout";

interface MasonryGalleryProps {
  images: GalleryItem[];
  title: string;
  className?: string;
}

export function MasonryGallery({
  images,
  title,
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
        return {
          id: `${title}-${idx}`,
          img: src,
          alt: `${title} screenshot ${idx + 1}`,
          title: `${title} — Screenshot ${idx + 1}`,
        };
      }),
    [images, isDark, title],
  );

  const handleItemClick = useCallback(() => {
    trigger("selection");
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
        hoverEffect="lift"
        focusOnHover
        captions="none"
        lightbox
        draggable
        onItemClick={handleItemClick}
      />
    </div>
  );
}
