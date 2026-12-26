import type { CanvasPalette } from "./canvas-types";

export const LIGHT_PALETTE: CanvasPalette = {
  isDark: false,
  bg: "#ffffff",
  surface: "#fafafa",
  ink: "#171717",
  inkSoft: "#525252",
  inkMuted: "#737373",
  line: "#e5e5e5",
  accent: "#1a7f37",
  levels: {
    0: "#ebedf0",
    1: "#9be9a8",
    2: "#40c463",
    3: "#30a14e",
    4: "#216e39",
  },
};

export const DARK_PALETTE: CanvasPalette = {
  isDark: true,
  bg: "#0a0a0a",
  surface: "#0f0f10",
  ink: "#ededed",
  inkSoft: "#a3a3a3",
  inkMuted: "#737373",
  line: "#262626",
  accent: "#39d353",
  levels: {
    0: "#1c2128",
    1: "#0e4429",
    2: "#006d32",
    3: "#26a641",
    4: "#39d353",
  },
};

export function getPalette(isDark: boolean): CanvasPalette {
  return isDark ? DARK_PALETTE : LIGHT_PALETTE;
}
