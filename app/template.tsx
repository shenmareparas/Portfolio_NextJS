"use client";

import {
  BlogFilters,
  ProjectFilters,
} from "@/components/providers/index-filters";
import { m } from "framer-motion";
import { usePathname } from "next/navigation";
import { useNavigation } from "@/components/providers/navigation-provider";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const section = pathname.split("/")[1];
  const page = <PageTransition>{children}</PageTransition>;

  // Keep filters above the changing transition wrapper for the section's lifetime.
  if (section === "projects") return <ProjectFilters>{page}</ProjectFilters>;
  if (section === "blog") return <BlogFilters>{page}</BlogFilters>;
  return page;
}

function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { previousPath } = useNavigation();

  const returningToIndex =
    (pathname === "/projects" || pathname === "/blog") &&
    previousPath?.startsWith(`${pathname}/`);

  if (returningToIndex) {
    return <div className="index-return flex flex-1 flex-col">{children}</div>;
  }

  // Skip wrapper transform/opacity on /about so the WebGL lanyard canvas doesn't
  // flicker when its containing block/compositor layer changes on mobile.
  if (previousPath === null || pathname === "/about") {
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
