import { Metadata } from "next";
import { profile } from "@/data/profile";
import { buildPageMetadata } from "@/lib/metadata";
import { DigitalBusinessCard } from "./digital-business-card";

export const metadata: Metadata = buildPageMetadata({
  title: "Connect",
  description: `Professional contact information for ${profile.fullName} - ${profile.title}. Scan to save contact or follow on social media.`,
  path: "/qr",
  ogTitle: `Connect with ${profile.fullName}`,
  ogDescription: `Digital business card for ${profile.fullName} - ${profile.title}.`,
});

export default function QrPage() {
  return <DigitalBusinessCard />;
}
