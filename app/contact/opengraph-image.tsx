import {
  createOgResponse,
  OG_CONTENT_TYPE,
  OG_SIZE,
} from "@/components/og/og-card";
import { SectionOgCard } from "@/components/og/og-layouts";
import { contactConfig } from "@/data/contact";

export const alt = "Contact Paras Shenmare";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return createOgResponse(
    await SectionOgCard({
      eyebrow: "Contact",
      title: contactConfig.headline,
      description: contactConfig.description,
      accentPrimary: "#f59e0b",
      accentSecondary: "#3b82f6",
      badges: ["Mobile Apps", "Web Projects", "Collaborations"],
    }),
  );
}
