import {
  createOgResponse,
  OG_CONTENT_TYPE,
  OG_SIZE,
} from "@/components/og/og-card";
import { SectionOgCard } from "@/components/og/og-layouts";
import { projects } from "@/data/projects";

export const alt = "Projects by Paras Shenmare";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return createOgResponse(
    await SectionOgCard({
      eyebrow: "Projects",
      title: `${projects.length} Shipped Apps & Tools`,
      description:
        "Mobile games, developer consoles, macOS utilities, and web applications built with craft and care.",
      accentPrimary: "#2ea66e",
      accentSecondary: "#0c81ff",
      badges: ["Android", "iOS", "macOS", "Web"],
    }),
  );
}
