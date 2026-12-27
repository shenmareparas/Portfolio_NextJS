import {
  createOgResponse,
  OG_CONTENT_TYPE,
  OG_SIZE,
} from "@/components/og/og-card";
import { HomeOgCard } from "@/components/og/og-layouts";

export const alt = "Paras Shenmare | Software Developer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return createOgResponse(await HomeOgCard());
}
