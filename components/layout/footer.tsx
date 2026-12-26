"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { socials } from "@/data/socials";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { RenderedIcon } from "@/components/ui/rendered-icon";
import { triggerMobileHaptic } from "@/lib/haptics";
import { FooterCta } from "./footer/footer-cta";
import { FooterWordmark } from "./footer/footer-wordmark";
import { FooterMetaBar } from "./footer/footer-meta-bar";

export interface FooterProjectLink {
  slug: string;
  title: string;
}

interface FooterProps {
  featuredProjects: FooterProjectLink[];
  projectCount: number;
}

const PRIMARY_LINKS = [
  { name: "Home", href: "/", chord: "g h" },
  { name: "Projects", href: "/projects", chord: "g p" },
  { name: "Blog", href: "/blog", chord: "" },
  { name: "About", href: "/about", chord: "g a" },
  { name: "Contact", href: "/contact", chord: "g c" },
] as const;

const FOCUS_RING =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function Footer({ featuredProjects, projectCount }: FooterProps) {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";

  return (
    <footer className="relative z-30 w-full border-t border-border/60 bg-background text-foreground">
      <div className="container mx-auto px-4 pt-12 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pt-16 md:pb-8">
        {!isContactPage && <FooterCta />}

        <div
          className={cn(
            "grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.4fr_1fr_1.15fr_1fr]",
            !isContactPage && "pt-12 lg:pt-14",
          )}
        >
          {/* Identity Colophon */}
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
            <div className="inline-flex w-fit items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-foreground font-mono text-xs font-bold tracking-tight text-background"
              >
                PS
              </span>
              <span className="text-base font-bold tracking-tight text-foreground">
                {profile.fullName}
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Software developer crafting mobile apps, web interfaces, and
              native macOS tools.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="space-y-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRIMARY_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => triggerMobileHaptic("light")}
                      className={cn(
                        "group inline-flex items-center gap-2 transition-colors no-underline",
                        isActive
                          ? "font-medium text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                        FOCUS_RING,
                      )}
                    >
                      <span>{item.name}</span>
                      {item.chord && (
                        <kbd
                          aria-hidden="true"
                          className="hidden rounded border border-border/70 bg-muted/50 px-1 py-0.5 font-mono text-[10px] leading-none text-muted-foreground opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 md:inline-block"
                        >
                          {item.chord}
                        </kbd>
                      )}
                    </Link>
                  </li>
                );
              })}
              <li>
                <a
                  href={profile.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => triggerMobileHaptic("light")}
                  className={cn(
                    "group inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground no-underline",
                    FOCUS_RING,
                  )}
                >
                  <span>Resume</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </nav>

          {/* Selected Work */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Selected Work
            </h3>
            <ul className="space-y-2.5 text-sm">
              {featuredProjects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    onClick={() => triggerMobileHaptic("light")}
                    className={cn(
                      "inline-block text-muted-foreground transition-colors hover:text-foreground no-underline line-clamp-1",
                      FOCUS_RING,
                    )}
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/projects"
                  onClick={() => triggerMobileHaptic("light")}
                  className={cn(
                    "group inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-muted-foreground no-underline",
                    FOCUS_RING,
                  )}
                >
                  <span>All {projectCount} projects</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="col-span-2 space-y-4 lg:col-span-1">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Connect
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm lg:grid-cols-1">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => triggerMobileHaptic("light")}
                    className={cn(
                      "group inline-flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground no-underline",
                      FOCUS_RING,
                    )}
                  >
                    <RenderedIcon
                      icon={social.icon}
                      className="h-4 w-4 shrink-0"
                    />
                    <span>{social.name}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <FooterWordmark />
        <FooterMetaBar />
      </div>
    </footer>
  );
}
