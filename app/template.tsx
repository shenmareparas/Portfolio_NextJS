"use client";

import { m } from "framer-motion";
import { usePathname } from "next/navigation";
import { useNavigation } from "@/components/providers/navigation-provider";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { previousPath } = useNavigation();

  // Check if we are on the projects page and came from a project details page
  const isBackFromProjectDetails =
    pathname === "/projects" &&
    previousPath?.startsWith("/projects/") &&
    previousPath !== "/projects";

  // Skip wrapper transform/opacity on /about so the WebGL lanyard canvas doesn't
  // flicker when its containing block/compositor layer changes on mobile.
  const shouldAnimate =
    previousPath !== null && !isBackFromProjectDetails && pathname !== "/about";

  if (!shouldAnimate) {
    return <div className="flex-1 flex flex-col">{children}</div>;
  }

  return (
    <m.div
      initial={{ y: 12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ease: "easeOut", duration: 0.35 }}
      className="flex-1 flex flex-col"
    >
      {children}
    </m.div>
  );
}
