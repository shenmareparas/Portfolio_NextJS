import type { CSSProperties } from "react";
import type { ProjectIndexItem } from "@/types/project";

export function getProjectStyles({ accentColor, logo }: ProjectIndexItem) {
  const light =
    typeof accentColor === "string" ? accentColor : accentColor?.light;
  const dark =
    typeof accentColor === "string" ? accentColor : accentColor?.dark;
  return {
    logoIsSvg: logo.toLowerCase().endsWith(".svg"),
    accentStyle: {
      "--project-accent": light,
      "--project-accent-dark": dark,
    } as CSSProperties,
    badgeStyle: accentColor
      ? ({
          "--accent-light": light,
          "--accent-dark": dark,
          "--accent-light-bg": `${light}14`,
          "--accent-dark-bg": `${dark}1f`,
        } as CSSProperties)
      : undefined,
  };
}
