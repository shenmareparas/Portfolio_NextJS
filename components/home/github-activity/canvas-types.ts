import type {
  ContributionDay,
  ContributionLevel,
  GithubContributionData,
} from "@/types/github";

export interface HoverHit {
  day: ContributionDay;
  x: number;
  y: number;
}

export interface CanvasPalette {
  isDark: boolean;
  bg: string;
  surface: string;
  ink: string;
  inkSoft: string;
  inkMuted: string;
  line: string;
  accent: string;
  levels: Record<ContributionLevel, string>;
}

export interface SceneDrawArgs {
  ctx: CanvasRenderingContext2D;
  compact: boolean;
  width: number;
  height: number;
  data: GithubContributionData;
  palette: CanvasPalette;
  progress: number;
  pointer: { x: number; y: number } | null;
}
