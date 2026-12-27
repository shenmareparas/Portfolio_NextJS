import { ImageResponse } from "next/og";
import type { ReactElement, ReactNode } from "react";
import { getOgFonts } from "@/lib/og-assets";

export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_CONTENT_TYPE = "image/png";

interface OgShellProps {
  accentPrimary: string;
  accentSecondary: string;
  footerRight?: string;
  children: ReactNode;
}

/**
 * High-contrast, band-free editorial poster shell engineered to stay
 * crisp and legible even when scaled down to 320px-wide mobile chat cards.
 */
export function OgShell({
  accentPrimary,
  footerRight = "@shenmareparas",
  children,
}: OgShellProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        backgroundColor: "#0a0a0a",
        color: "#fafafa",
        fontFamily: "Inter",
        padding: "64px 72px 54px 72px",
        overflow: "hidden",
      }}
    >
      {/* Subtle top accent bar */}
      <div
        style={{
          position: "absolute",
          top: "0px",
          left: "0px",
          right: "0px",
          height: "6px",
          backgroundColor: accentPrimary,
          display: "flex",
        }}
      />

      {/* Main content */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "space-between",
        }}
      >
        {children}

        {/* Bold, mobile-readable footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "2px solid rgba(255,255,255,0.12)",
          }}
        >
          <span
            style={{
              fontSize: "26px",
              fontWeight: 600,
              color: "#fafafa",
              letterSpacing: "-0.01em",
            }}
          >
            shenmareparas.tech
          </span>
          <span
            style={{
              fontSize: "25px",
              fontWeight: 500,
              color: "#d4d4d8",
            }}
          >
            {footerRight}
          </span>
        </div>
      </div>
    </div>
  );
}

interface OgEyebrowProps {
  label: string;
  accent: string;
}

export function OgEyebrow({ label, accent }: OgEyebrowProps) {
  return (
    <span
      style={{
        fontSize: "26px",
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: accent,
      }}
    >
      {label}
    </span>
  );
}

export async function createOgResponse(element: ReactElement) {
  const fonts = await getOgFonts();
  return new ImageResponse(element, {
    ...OG_SIZE,
    fonts,
  });
}
