"use client";

import dynamic from "next/dynamic";

export const CoverflowCarousel = dynamic(
  () =>
    import("./coverflow-carousel").then((module) => module.CoverflowCarousel),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="h-[700px] sm:h-[770px] md:h-[825px] xl:h-full"
      />
    ),
  },
);

export const MasonryGallery = dynamic(
  () => import("./masonry-gallery").then((module) => module.MasonryGallery),
  { ssr: false },
);
