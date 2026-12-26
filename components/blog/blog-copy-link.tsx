"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Link2 } from "lucide-react";
import { COPY_EASE, CopyCheckmark } from "@/components/ui/copy-checkmark";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

const COPY_RESET_MS = 2000;

interface BlogCopyLinkProps {
  path: string;
}

export function BlogCopyLink({ path }: BlogCopyLinkProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const { trigger } = useMobileHaptics();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const url =
      typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
    const ok = await copyText(url);
    if (!ok) return;

    trigger("selection");
    setCopied(true);
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, COPY_RESET_MS);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Link copied" : "Copy link to post"}
      aria-live="polite"
      className={cn(
        "relative inline-flex items-center overflow-hidden rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer",
        copied
          ? "border-emerald-500/45 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          : "border-border/70 bg-background/75 text-foreground/85 hover:border-border hover:bg-background/95 hover:text-foreground",
      )}
    >
      <span className="inline-grid items-center justify-items-center">
        <span
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap"
        >
          <Link2 className="h-3.5 w-3.5 shrink-0" />
          <span>Copy link</span>
        </span>

        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <m.span
              key="copied"
              aria-hidden="true"
              className="col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap"
              initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.94 }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.2,
                ease: COPY_EASE,
              }}
            >
              <CopyCheckmark
                reduceMotion={reduceMotion}
                className="text-emerald-600 dark:text-emerald-400"
              />
              <span className="font-medium text-emerald-700 dark:text-emerald-300">
                Copied!
              </span>
            </m.span>
          ) : (
            <m.span
              key="copy"
              aria-hidden="true"
              className="col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap"
              initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.94 }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.18,
                ease: COPY_EASE,
              }}
            >
              <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Copy link</span>
            </m.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
