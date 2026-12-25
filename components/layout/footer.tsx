"use client";

import { usePathname } from "next/navigation";
import { socials } from "@/data/socials";
import { siteConfig } from "@/data/config";
import { WarmTooltip, WarmTooltipGroup } from "@/components/ui/warm-tooltip";
import { cn } from "@/lib/utils";
import { RenderedIcon } from "@/components/ui/rendered-icon";
import { triggerMobileHaptic } from "@/lib/haptics";

export function Footer() {
  const pathname = usePathname();

  // Hide footer on mobile for home and projects pages
  const isHomePage = pathname === "/";
  const isProjectsPage =
    pathname === "/projects" || pathname.startsWith("/projects/");
  const hideFooterOnMobile = isHomePage || isProjectsPage;
  // Hide social buttons on mobile for contact page
  const isContactPage = pathname === "/contact";

  return (
    <footer
      className={cn(
        "border-t border-border/40 bg-background pb-20 md:pb-0 md:fixed md:bottom-0 md:left-0 md:z-50 md:w-full md:bg-background/95 md:backdrop-blur md:supports-[backdrop-filter]:bg-background/60",
        hideFooterOnMobile && "hidden md:block",
      )}
    >
      <div className="container mx-auto flex flex-col-reverse items-center justify-between gap-4 py-6 md:h-16 md:flex-row md:py-0 px-4">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            {siteConfig.footer.copyright}
          </p>
        </div>
        <div
          className={cn(
            "flex items-center gap-4",
            isContactPage && "hidden md:flex",
          )}
        >
          <WarmTooltipGroup delay={250} warmWindow={350} travel={280} lean={7}>
            {socials.map((social) => (
              <WarmTooltip key={social.name} content={social.name} side="top">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => triggerMobileHaptic("light")}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  aria-label={social.name}
                >
                  <RenderedIcon icon={social.icon} className="h-5 w-5" />
                </a>
              </WarmTooltip>
            ))}
          </WarmTooltipGroup>
        </div>
      </div>
    </footer>
  );
}
