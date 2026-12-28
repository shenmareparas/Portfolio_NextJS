import { createOgResponse, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-response";
import { SectionOgCard } from "@/components/og/og-layouts";
import { profile } from "@/data/profile";

export const alt = `Connect with ${profile.fullName}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return createOgResponse(
    await SectionOgCard({
      eyebrow: "Digital Business Card",
      title: profile.fullName,
      description: profile.title,
      accentPrimary: "#10b981",
      showPortrait: true,
      footerRight: profile.email,
    }),
  );
}
