"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { cn } from "@/lib/utils";
import { Home, FolderCode, BookOpen, User, Send, Search } from "lucide-react";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { useKeyboard } from "@/components/providers/keyboard-provider";
import { useIsMac, useIsMobile } from "@/hooks/use-is-windows";
import { WarmTooltip } from "@/components/ui/warm-tooltip";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Projects", href: "/projects", icon: FolderCode },
  { name: "Blog", href: "/blog", icon: BookOpen },
  { name: "About", href: "/about", icon: User },
  { name: "Contact", href: "/contact", icon: Send },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const haptic = useMobileHaptics();
  const { openCommandPalette } = useKeyboard();
  const isMac = useIsMac();
  const isMobile = useIsMobile();

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-background/60 bg-background/95 border-border/40">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 relative">
          <div className="flex items-center gap-2 z-50">
            <Link
              href="/"
              prefetch={false}
              onMouseEnter={() => router.prefetch("/")}
              onClick={() => haptic.trigger("light")}
              className="flex items-center space-x-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background no-underline"
            >
              <span className="text-xl font-bold">Paras Shenmare</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-2 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            {navItems.map((item) => {
              const isCurrentPage = pathname === item.href;
              const isActive =
                item.href === "/"
                  ? isCurrentPage
                  : isCurrentPage || pathname.startsWith(`${item.href}/`);

              const handleClick = (e: React.MouseEvent) => {
                if (isCurrentPage) {
                  e.preventDefault();
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }
              };

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  onMouseEnter={() => router.prefetch(item.href)}
                  onFocus={() => router.prefetch(item.href)}
                  onClick={handleClick}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-colors hover:text-primary rounded-full no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    isActive
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  <span className="relative z-10">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2 z-50">
            {!isMobile && (
              <WarmTooltip content="Search" side="bottom" delay={250}>
                <button
                  type="button"
                  onClick={openCommandPalette}
                  aria-label="Search commands and projects"
                  aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
                  className="group hidden md:inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-muted/40 hover:bg-muted/70 hover:border-border px-2.5 py-1.5 text-muted-foreground hover:text-foreground transition-[colors,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <kbd
                    aria-hidden="true"
                    suppressHydrationWarning
                    className="inline-flex items-center rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground group-hover:text-foreground transition-colors"
                  >
                    {isMac ? "⌘K" : "Ctrl+K"}
                  </kbd>
                </button>
              </WarmTooltip>
            )}

            <ThemeSwitcher />
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile"
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
      >
        <div className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t border-border/40">
          <div className="flex items-center justify-around h-16 px-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isCurrentPage = pathname === item.href;
              const isActive =
                item.href === "/"
                  ? isCurrentPage
                  : isCurrentPage || pathname.startsWith(`${item.href}/`);

              const handleClick = (e: React.MouseEvent) => {
                haptic.trigger(isCurrentPage ? "light" : "selection");
                if (isCurrentPage) {
                  e.preventDefault();
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }
              };

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  onClick={handleClick}
                  className={cn(
                    "relative flex flex-col items-center justify-center flex-1 h-full py-2 transition-colors no-underline",
                    isActive ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-2 top-1 bottom-1 z-0 rounded-xl transition-opacity duration-200",
                      isActive ? "bg-primary/10 opacity-100" : "opacity-0",
                    )}
                  />
                  <Icon
                    className={cn(
                      "relative z-10 w-5 h-5 mb-1 transition-transform",
                      isActive && "scale-110",
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "relative z-10 text-xs font-medium transition-colors",
                      isActive && "font-semibold",
                    )}
                  >
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
          {/* Safe area padding for devices with home indicator */}
          <div className="h-[env(safe-area-inset-bottom)]" />
        </div>
      </nav>
    </>
  );
}
