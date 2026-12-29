import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.title,
    short_name: "Paras Shenmare",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: "/icon.webp",
        sizes: "512x512",
        type: "image/webp",
      },
      {
        src: "/apple-icon.webp",
        sizes: "180x180",
        type: "image/webp",
      },
    ],
  };
}
