"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { createBadgeTextures, type BadgeTextures } from "./lanyard-textures";
import type { LanyardProps } from "@/components/ui/lanyard/types";

const Lanyard = dynamic(
  () => import("@/components/ui/lanyard").then((m) => m.Lanyard),
  { ssr: false },
);

export function DeveloperBadge({
  size,
  strapLength,
  anchor,
  children,
}: Pick<LanyardProps, "size" | "strapLength" | "anchor"> & {
  children?: React.ReactNode;
}) {
  const [textures, setTextures] = useState<BadgeTextures | null>(null);

  useEffect(() => {
    let cancelled = false;
    // Start loading the Three.js chunk in parallel with texture generation
    void import("@/components/ui/lanyard");
    createBadgeTextures().then((result) => {
      if (!cancelled) setTextures(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!textures) return null;
  return (
    <>
      <Lanyard
        frontImage={textures.front}
        backImage={textures.back}
        strapImage={textures.strap}
        cardColor="#fafafa"
        strapColor="#111113"
        finish="glossy"
        metal="silver"
        orientation="portrait"
        cornerRadius={0.28}
        size={size}
        strapLength={strapLength}
        strapWidth={0.65}
        anchor={anchor}
        breeze={0.4}
        interactive
        intro
      />
      {children}
    </>
  );
}
