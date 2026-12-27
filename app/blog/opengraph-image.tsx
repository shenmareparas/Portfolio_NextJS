import {
  createOgResponse,
  OG_CONTENT_TYPE,
  OG_SIZE,
} from "@/components/og/og-card";
import { SectionOgCard } from "@/components/og/og-layouts";

export const alt = "Blog by Paras Shenmare";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return createOgResponse(
    await SectionOgCard({
      eyebrow: "Blog",
      title: "Notes & Deep Dives",
      description:
        "Writing on mobile engineering, chess app analytics, performance, accessibility, and lessons from shipping.",
      accentPrimary: "#818cf8",
      accentSecondary: "#2ea66e",
      badges: ["Engineering", "Product", "Growth"],
    }),
  );
}
