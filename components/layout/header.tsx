"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { WarmTooltip } from "@/components/ui/warm-tooltip";
import { useOpenCommandPalette } from "@/components/providers/keyboard-provider";
import { useIsMac, useIsMobile } from "@/hooks/use-device-platform";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { cn } from "@/lib/utils";
import { MobileNavPanel } from "./mobile-nav-panel";
import {
  NAV_FOCUS_RING,
  NAV_PILL_SPRING,
  isNavItemActive,
  primaryNavItems,
} from "./nav-items";

interface PillState {
  x: number;
  width: number;
  visible: boolean;
  slide: boolean;
}

const INITIAL_PILL: PillState = {
  x: 0,
  width: 0,
  visible: false,
  slide: false,
};

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeMobileViewport(callback: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getMobileViewportSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getMobileViewportServerSnapshot() {
  return false;
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const haptic = useMobileHaptics();
  const openCommandPalette = useOpenCommandPalette();
  const isMac = useIsMac();
  const isMobile = useIsMobile();
  const isMobileViewport = useSyncExternalStore(
    subscribeMobileViewport,
    getMobileViewportSnapshot,
    getMobileViewportServerSnapshot,
  );
  const prefersReducedMotion = useReducedMotion();

  const panelId = useId();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [pill, setPill] = useState<PillState>(INITIAL_PILL);

  const isDrawerOpen = isMenuOpen && isMobileViewport;

  useScrollLock(isDrawerOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen]);

  const handleLinkEnter = (e: React.SyntheticEvent<HTMLElement>) => {
    const { offsetLeft, offsetWidth } = e.currentTarget;
    setPill((prev) => ({
      x: offsetLeft,
      width: offsetWidth,
      visible: true,
      slide: prev.visible,
    }));
  };

  const handleListLeave = () => {
    setPill((prev) => ({ ...prev, visible: false }));
  };

  const pillTransition =
    prefersReducedMotion || !pill.slide ? { duration: 0 } : NAV_PILL_SPRING;

  return (
    <>
      <AnimatePresence>
        {isDrawerOpen && (
          <m.div
            key="nav-scrim"
            aria-hidden="true"
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm dark:bg-black/50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
          />
        )}
      </AnimatePresence>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 sm:pt-5 lg:pt-6">
        <div
          data-scrolled={isScrolled || isDrawerOpen}
          className="pointer-events-auto w-full max-w-[420px] rounded-[26px] border border-border/50 bg-background/60 text-foreground backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.14)] dark:bg-background/55 dark:shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] transition-shadow duration-300 data-[scrolled=true]:shadow-[0_14px_36px_-14px_rgb(0_0_0/0.22)] dark:data-[scrolled=true]:shadow-[0_18px_44px_-14px_rgb(0_0_0/0.75)] md:w-auto md:max-w-none"
        >
          <nav
            aria-label="Primary"
            className="flex h-[52px] items-center pr-1.5 pl-4 md:pl-5"
          >
            <Link
              href="/"
              prefetch={false}
              onMouseEnter={() => router.prefetch("/")}
              onClick={(e) => {
                haptic.trigger("light");
                setIsMenuOpen(false);
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={cn(
                "inline-flex shrink-0 items-center rounded-full text-[16px] leading-none font-bold tracking-[-0.02em] text-foreground no-underline transition-opacity duration-200 hover:opacity-80",
                NAV_FOCUS_RING,
              )}
            >
              <span className="min-[360px]:hidden">Paras</span>
              <span className="hidden min-[360px]:inline">Paras Shenmare</span>
            </Link>

            {/* Desktop sliding-pill navigation */}
            <ul
              onPointerLeave={handleListLeave}
              className="relative ml-6 hidden h-9 items-center md:flex lg:ml-8"
            >
              <m.li
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[80px] origin-left rounded-full bg-secondary"
                initial={false}
                animate={{
                  x: pill.x,
                  scaleX: pill.width / 80,
                  opacity: pill.visible ? 1 : 0,
                }}
                transition={{
                  x: pillTransition,
                  scaleX: pillTransition,
                  opacity: { duration: prefersReducedMotion ? 0 : 0.18 },
                }}
              />
              {primaryNavItems.map((item) => {
                const isCurrentPage = pathname === item.href;
                const isActive = isNavItemActive(pathname, item.href);

                const handleClick = (e: React.MouseEvent) => {
                  if (isCurrentPage) {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                };

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      aria-current={isActive ? "page" : undefined}
                      onMouseEnter={() => router.prefetch(item.href)}
                      onPointerEnter={handleLinkEnter}
                      onFocus={(e) => {
                        router.prefetch(item.href);
                        handleLinkEnter(e);
                      }}
                      onBlur={handleListLeave}
                      onClick={handleClick}
                      className={cn(
                        "relative flex h-9 items-center rounded-full border px-3.5 text-sm leading-none transition-colors duration-200 no-underline",
                        isActive
                          ? "border-border/60 bg-foreground/[0.07] font-medium text-foreground dark:bg-foreground/[0.1]"
                          : "border-transparent text-muted-foreground hover:text-foreground",
                        NAV_FOCUS_RING,
                      )}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="ml-auto flex items-center gap-1 md:ml-6 lg:ml-8">
              {!isMobile && (
                <WarmTooltip content="Search" side="bottom" delay={250}>
                  <button
                    type="button"
                    onClick={openCommandPalette}
                    aria-label="Search commands and projects"
                    aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
                    className={cn(
                      "hidden h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border/70 bg-muted/40 px-2.5 text-muted-foreground transition-[colors,border-color] duration-200 hover:border-border hover:bg-muted/70 hover:text-foreground md:inline-flex",
                      NAV_FOCUS_RING,
                    )}
                  >
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                    <kbd
                      aria-hidden="true"
                      className="inline-flex items-center rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground"
                    >
                      <span className="shortcut-mac">⌘K</span>
                      <span className="shortcut-other">Ctrl+K</span>
                    </kbd>
                  </button>
                </WarmTooltip>
              )}

              <ThemeSwitcher className="h-9 w-9 text-foreground" />

              <button
                ref={toggleButtonRef}
                type="button"
                aria-expanded={isDrawerOpen}
                aria-controls={panelId}
                aria-label={isDrawerOpen ? "Close menu" : "Open menu"}
                onClick={() => {
                  haptic.trigger("light");
                  setIsMenuOpen((prev) => !prev);
                }}
                className={cn(
                  "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 md:hidden",
                  isDrawerOpen
                    ? "border-transparent bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border-border/60 bg-foreground/[0.06] text-foreground hover:bg-foreground/[0.1] dark:bg-foreground/[0.08] dark:hover:bg-foreground/[0.14]",
                  NAV_FOCUS_RING,
                )}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="size-5"
                >
                  <path
                    d="M4 7.5h12"
                    className={cn(
                      "origin-center transition-transform duration-300 [transform-box:fill-box]",
                      isDrawerOpen && "translate-y-[2.5px] rotate-45",
                    )}
                  />
                  <path
                    d="M4 12.5h12"
                    className={cn(
                      "origin-center transition-transform duration-300 [transform-box:fill-box]",
                      isDrawerOpen && "-translate-y-[2.5px] -rotate-45",
                    )}
                  />
                </svg>
              </button>
            </div>
          </nav>

          <MobileNavPanel
            id={panelId}
            isOpen={isDrawerOpen}
            pathname={pathname}
            onClose={() => setIsMenuOpen(false)}
          />
        </div>
      </header>
    </>
  );
}
