import { ImageResponse } from "next/og";
import type { ReactElement } from "react";
import { getOgFonts } from "@/lib/og-assets";

export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_CONTENT_TYPE = "image/png";

export async function createOgResponse(element: ReactElement) {
  const fonts = await getOgFonts();
  return new ImageResponse(element, {
    ...OG_SIZE,
    fonts,
  });
}
