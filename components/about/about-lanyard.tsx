"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createBadgeTextures, type BadgeTextures } from "./lanyard-textures";

const Lanyard = dynamic(
  () => import("@/components/ui/lanyard").then((m) => m.Lanyard),
  { ssr: false },
);

const EMPTY_SUBSCRIBE = () => () => {};
const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getDesktopServerSnapshot() {
  return false;
}

export function AboutLanyard() {
  const mounted = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot,
  );
  const [textures, setTextures] = useState<BadgeTextures | null>(null);

  useEffect(() => {
    if (!mounted) return undefined;
    let cancelled = false;
    // Start loading the Three.js chunk in parallel with texture generation
    void import("@/components/ui/lanyard");
    createBadgeTextures().then((result) => {
      if (!cancelled) setTextures(result);
    });
    return () => {
      cancelled = true;
    };
  }, [mounted]);

  return (
    <>
      <div
        className="absolute top-16 left-0 right-0 h-[calc(100svh-4rem)] w-screen z-20 select-none lg:fixed lg:z-20 lg:h-[calc(100dvh-4rem)]"
        role="img"
        aria-label="Interactive 3D developer badge for Paras Shenmare. Drag to swing or click to flip."
      >
        {textures && (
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
            size={isDesktop ? 0.38 : 0.32}
            strapLength={isDesktop ? 0.56 : 0.16}
            strapWidth={0.65}
            anchor={isDesktop ? 0.85 : "center"}
            breeze={0.4}
            interactive
            intro
          />
        )}
      </div>
      {textures && (
        <p
          aria-hidden="true"
          className="pointer-events-none absolute z-10 left-1/2 -translate-x-1/2 top-[calc(4rem+54dvh)] lg:fixed lg:top-auto lg:bottom-[15dvh] lg:left-[85%] text-[11px] font-mono tracking-wider text-muted-foreground/50 whitespace-nowrap"
        >
          {isDesktop ? "Drag · Click to flip" : "Drag · Tap to flip"}
        </p>
      )}
    </>
  );
}
