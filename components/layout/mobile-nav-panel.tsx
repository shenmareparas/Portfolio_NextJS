"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import {
  NAV_EASE,
  NAV_EXIT_EASE,
  NAV_FOCUS_RING,
  isNavItemActive,
  primaryNavItems,
} from "./nav-items";

interface MobileNavPanelProps {
  id: string;
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileNavPanel({
  id,
  isOpen,
  pathname,
  onClose,
}: MobileNavPanelProps) {
  const router = useRouter();
  const haptic = useMobileHaptics();
  const prefersReducedMotion = useReducedMotion();
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [wasOpen, setWasOpen] = useState(isOpen);

  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (!isOpen) {
      setPendingHref(null);
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    for (const item of primaryNavItems) {
      router.prefetch(item.href);
    }
  }, [isOpen, router]);

  const d = (seconds: number) => (prefersReducedMotion ? 0 : seconds);

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          key="mobile-fullscreen-nav"
          id={id}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            pointerEvents: "none",
            transition: {
              duration: d(0.28),
              delay: d(0.12),
              ease: NAV_EXIT_EASE,
            },
          }}
          transition={{ duration: d(0.28), ease: NAV_EASE }}
          onClick={(e) => {
            if (e.target instanceof Element && !e.target.closest("a, button")) {
              haptic.trigger("light");
              onClose();
            }
          }}
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-background/95 px-6 pt-28 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] backdrop-blur-2xl backdrop-saturate-150 md:hidden"
        >
          <div className="my-auto flex flex-col">
            <m.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: 0,
                      y: 6,
                      transition: {
                        duration: d(0.2),
                        delay: d(0.1),
                        ease: NAV_EXIT_EASE,
                      },
                    }
              }
              transition={{ duration: d(0.32), ease: NAV_EASE }}
              className="mb-3 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase"
            >
              Navigation
            </m.p>

            <nav aria-label="Mobile navigation">
              <ul className="divide-y divide-border/50 border-y border-border/50">
                {primaryNavItems.map((item, index) => {
                  const isCurrentPage = pathname === item.href;
                  const isActive = pendingHref
                    ? pendingHref === item.href
                    : isNavItemActive(pathname, item.href);

                  const handleClick = (e: React.MouseEvent) => {
                    haptic.trigger(isCurrentPage ? "light" : "selection");
                    if (isCurrentPage) {
                      onClose();
                      e.preventDefault();
                      window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                      });
                    } else {
                      setPendingHref(item.href);
                    }
                  };

                  return (
                    <li key={item.href} className="overflow-hidden">
                      <m.div
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 28 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : {
                                opacity: 0,
                                y: 20,
                                transition: {
                                  duration: d(0.22),
                                  delay: d(
                                    (primaryNavItems.length - 1 - index) * 0.03,
                                  ),
                                  ease: NAV_EXIT_EASE,
                                },
                              }
                        }
                        transition={{
                          duration: d(0.45),
                          ease: NAV_EASE,
                          delay: d(0.05 + index * 0.045),
                        }}
                      >
                        <Link
                          href={item.href}
                          prefetch={false}
                          aria-current={isActive ? "page" : undefined}
                          onTouchStart={() => router.prefetch(item.href)}
                          onClick={handleClick}
                          className={cn(
                            "group flex w-full items-center justify-between py-4 transition-[color,transform] duration-200 active:scale-[0.985] no-underline sm:py-5",
                            isActive
                              ? "text-foreground"
                              : "text-muted-foreground hover:text-foreground",
                            NAV_FOCUS_RING,
                          )}
                        >
                          <div className="flex items-baseline gap-4">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "font-mono text-xs tabular-nums transition-colors duration-200",
                                isActive
                                  ? "text-foreground"
                                  : "text-muted-foreground",
                              )}
                            >
                              0{index + 1}
                            </span>
                            <span className="text-[2.25rem] leading-none font-semibold tracking-[-0.03em] sm:text-5xl">
                              {item.name}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            {isActive ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-foreground/[0.06] px-2.5 py-1 font-mono text-[10px] tracking-wider text-foreground uppercase dark:bg-foreground/[0.1]">
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 rounded-full bg-foreground"
                                />
                                Current
                              </span>
                            ) : (
                              <ArrowUpRight
                                aria-hidden="true"
                                className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                              />
                            )}
                          </div>
                        </Link>
                      </m.div>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: 0,
                    y: 10,
                    transition: {
                      duration: d(0.18),
                      ease: NAV_EXIT_EASE,
                    },
                  }
            }
            transition={{
              duration: d(0.4),
              ease: NAV_EASE,
              delay: d(0.24),
            }}
            className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border/50 pt-5"
          >
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => haptic.trigger("light")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md py-1 text-xs font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground no-underline",
                  NAV_FOCUS_RING,
                )}
              >
                <span>{social.name}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
