"use client";

import { usePathname } from "next/navigation";
import { Header } from "./header";
import { Footer, type FooterProjectLink } from "./footer";
import { GoToTop } from "@/components/ui/go-to-top";

interface SiteShellProps {
  children: React.ReactNode;
  featuredProjects: FooterProjectLink[];
  projectCount: number;
}

export function SiteShell({
  children,
  featuredProjects,
  projectCount,
}: SiteShellProps) {
  const pathname = usePathname();
  const isQrPage = pathname === "/qr";
  const isProjectDetailPage = pathname.startsWith("/projects/");
  const isBlogDetailPage = pathname.startsWith("/blog/");

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-xl focus:shadow-xl focus:ring-2 focus:ring-ring focus:outline-none"
      >
        Skip to main content
      </a>
      {!isQrPage && (
        <>
          <Header />
          <GoToTop />
        </>
      )}
      <main
        id="main-content"
        tabIndex={-1}
        className={
          isQrPage
            ? "w-full min-h-svh focus:outline-none"
            : `flex-1 flex flex-col focus:outline-none ${isBlogDetailPage ? "" : "pt-20 sm:pt-22 lg:pt-24"}`
        }
      >
        {children}
      </main>
      {!isQrPage && !isProjectDetailPage && (
        <Footer
          featuredProjects={featuredProjects}
          projectCount={projectCount}
        />
      )}
    </>
  );
}
