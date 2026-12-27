"use client";

import { usePathname } from "next/navigation";
import { Header } from "./header";
import { Footer, type FooterProjectLink } from "./footer";
import { GoToTop } from "@/components/ui/go-to-top";

interface ClientLayoutProps {
  children: React.ReactNode;
  featuredProjects: FooterProjectLink[];
  projectCount: number;
}

export function ClientLayout({
  children,
  featuredProjects,
  projectCount,
}: ClientLayoutProps) {
  const pathname = usePathname();
  const isQrPage = pathname === "/qr";
  const isProjectDetailPage =
    pathname.startsWith("/projects/") && pathname !== "/projects";
  const isBlogDetailPage =
    pathname.startsWith("/blog/") && pathname !== "/blog";

  if (isQrPage) {
    return (
      <>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-xl focus:shadow-xl focus:ring-2 focus:ring-ring focus:outline-none"
        >
          Skip to main content
        </a>
        <main
          id="main-content"
          tabIndex={-1}
          className="w-full min-h-svh focus:outline-none"
        >
          {children}
        </main>
      </>
    );
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-xl focus:shadow-xl focus:ring-2 focus:ring-ring focus:outline-none"
      >
        Skip to main content
      </a>
      <Header />
      <GoToTop />
      <main
        id="main-content"
        tabIndex={-1}
        className={`flex-1 flex flex-col focus:outline-none ${isBlogDetailPage ? "" : "pt-20 sm:pt-22 lg:pt-24"}`}
      >
        {children}
      </main>
      {!isProjectDetailPage && (
        <Footer
          featuredProjects={featuredProjects}
          projectCount={projectCount}
        />
      )}
    </>
  );
}
