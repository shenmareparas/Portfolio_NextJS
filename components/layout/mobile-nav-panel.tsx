"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import {
  NAV_EASE,
  NAV_FOCUS_RING,
  isNavItemActive,
  primaryNavItems,
} from "./nav-items";

interface MobileNavPanelProps {
  id: string;
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
  onOpenSearch: () => void;
}

export function MobileNavPanel({
  id,
  isOpen,
  pathname,
  onClose,
  onOpenSearch,
}: MobileNavPanelProps) {
  const router = useRouter();
  const haptic = useMobileHaptics();
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <m.div
          id={id}
          className="grid overflow-hidden md:hidden"
          initial={{ gridTemplateRows: "0fr" }}
          animate={{ gridTemplateRows: "1fr" }}
          exit={{ gridTemplateRows: "0fr" }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.45,
            ease: NAV_EASE,
          }}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="px-2 pt-1 pb-2">
              <ul aria-label="Mobile navigation">
                {primaryNavItems.map((item, index) => {
                  const isCurrentPage = pathname === item.href;
                  const isActive = isNavItemActive(pathname, item.href);

                  const handleClick = (e: React.MouseEvent) => {
                    haptic.trigger(isCurrentPage ? "light" : "selection");
                    onClose();
                    if (isCurrentPage) {
                      e.preventDefault();
                      window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                      });
                    }
                  };

                  return (
                    <m.li
                      key={item.href}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.45,
                        ease: NAV_EASE,
                        delay: prefersReducedMotion ? 0 : 0.06 + 0.045 * index,
                      }}
                    >
                      <Link
                        href={item.href}
                        prefetch={false}
                        aria-current={isActive ? "page" : undefined}
                        onTouchStart={() => router.prefetch(item.href)}
                        onClick={handleClick}
                        className={cn(
                          "flex h-[52px] items-center justify-between rounded-2xl px-3 text-xl leading-none font-medium tracking-[-0.02em] transition-colors duration-200 hover:bg-muted no-underline",
                          isActive
                            ? "bg-secondary text-foreground"
                            : "text-foreground/85",
                          NAV_FOCUS_RING,
                        )}
                      >
                        <span>{item.name}</span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs tracking-tight text-muted-foreground"
                        >
                          0{index + 1}
                        </span>
                      </Link>
                    </m.li>
                  );
                })}
              </ul>

              <m.div
                className="mt-2"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  ease: NAV_EASE,
                  delay: prefersReducedMotion ? 0 : 0.3,
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    haptic.trigger("light");
                    onClose();
                    onOpenSearch();
                  }}
                  className={cn(
                    "flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-secondary text-[15px] leading-none font-medium text-foreground transition-colors duration-200 hover:bg-muted",
                    NAV_FOCUS_RING,
                  )}
                >
                  <Search
                    className="h-4 w-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span>Search</span>
                </button>
              </m.div>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
