import {
  createOgResponse,
  OG_CONTENT_TYPE,
  OG_SIZE,
} from "@/components/og/og-card";
import { SectionOgCard } from "@/components/og/og-layouts";

export const alt = "About Paras Shenmare";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return createOgResponse(
    await SectionOgCard({
      eyebrow: "About",
      title: "Paras Shenmare",
      description:
        "Software Developer focused on cross-platform Flutter, native Android/iOS, and fast accessible web apps.",
      accentPrimary: "#6366f1",
      accentSecondary: "#38bdf8",
      badges: ["Flutter", "Kotlin", "Swift", "Next.js"],
      showPortrait: true,
    }),
  );
}
