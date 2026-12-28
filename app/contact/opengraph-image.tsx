import { createOgResponse, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-response";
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
    }),
  );
}
