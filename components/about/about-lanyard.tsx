"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/data/profile";
import { DeveloperBadge } from "./developer-badge";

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
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot,
  );
  return (
    <>
      <div
        className="absolute top-0 left-0 right-0 h-svh w-full z-20 select-none lg:fixed lg:z-20 lg:h-dvh"
        role="img"
        aria-label={`Interactive 3D developer badge for ${profile.fullName}. Drag to swing or click to flip.`}
      >
        <DeveloperBadge
          size={isDesktop ? 0.38 : 0.32}
          strapLength={isDesktop ? 0.56 : 0.16}
          anchor={isDesktop ? 0.85 : "center"}
        >
          <p
            aria-hidden="true"
            className="pointer-events-none absolute z-10 left-1/2 -translate-x-1/2 top-[calc(4rem+54svh)] lg:fixed lg:top-auto lg:bottom-[15dvh] lg:left-[85%] text-[11px] font-mono tracking-wider text-muted-foreground/50 whitespace-nowrap"
          >
            {isDesktop ? "Drag · Click to flip" : "Drag · Tap to flip"}
          </p>
        </DeveloperBadge>
      </div>
    </>
  );
}
