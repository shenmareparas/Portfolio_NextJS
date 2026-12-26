"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowRight, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/config";
import { useToast } from "@/hooks/use-toast";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

const COPY_EASE = [0.22, 1, 0.36, 1] as const;

export function FooterCta() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const { toast } = useToast();
  const haptic = useMobileHaptics();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyText(profile.email);
    if (!ok) {
      haptic.trigger("error");
      toast({
        title: "Copy failed",
        description: `Reach me directly at ${profile.email}`,
        variant: "destructive",
      });
      return;
    }

    haptic.trigger("success");
    setCopied(true);
    toast({
      title: "Email copied",
      description: profile.email,
      variant: "success",
    });

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2200);
  }, [haptic, toast]);

  return (
    <div className="flex flex-col gap-8 border-b border-border/50 pb-12 lg:flex-row lg:items-end lg:justify-between lg:pb-14">
      <div className="max-w-xl space-y-3">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {siteConfig.footer.ctaHeading}
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {siteConfig.footer.ctaDescription}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          asChild
          size="lg"
          className="group h-11 rounded-full px-6 font-medium"
        >
          <Link href="/contact" onClick={() => haptic.trigger("medium")}>
            Start a conversation
            <ArrowRight
              className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleCopyEmail}
          aria-label={
            copied ? "Email copied to clipboard" : `Copy ${profile.email}`
          }
          className={cn(
            "relative h-11 rounded-full px-5 text-sm overflow-hidden transition-[border-color,background-color,color,transform] duration-200 active:scale-[0.98]",
            copied &&
              "border-emerald-500/45 bg-emerald-500/10 text-foreground hover:bg-emerald-500/15 hover:text-foreground",
          )}
        >
          <span className="inline-grid items-center justify-items-center">
            {/* Invisible spacer keeps button width steady across states */}
            <span
              aria-hidden="true"
              className="invisible col-start-1 row-start-1 inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Copy className="h-4 w-4 shrink-0" />
              <span>{profile.email}</span>
            </span>

            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <m.span
                  key="copied"
                  aria-hidden="true"
                  className="col-start-1 row-start-1 inline-flex items-center gap-2 whitespace-nowrap"
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 10, scale: 0.94 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10, scale: 0.94 }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : 0.22,
                    ease: COPY_EASE,
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  >
                    <m.path
                      d="M5 12.5 L10 17.5 L19 7.5"
                      initial={reduceMotion ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.28,
                        delay: reduceMotion ? 0 : 0.05,
                        ease: COPY_EASE,
                      }}
                    />
                  </svg>
                  <span className="text-emerald-700 dark:text-emerald-300 font-medium">
                    Copied!
                  </span>
                </m.span>
              ) : (
                <m.span
                  key="idle"
                  aria-hidden="true"
                  className="col-start-1 row-start-1 inline-flex items-center gap-2 whitespace-nowrap"
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 10, scale: 0.94 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10, scale: 0.94 }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : 0.2,
                    ease: COPY_EASE,
                  }}
                >
                  <Copy
                    className="h-4 w-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="truncate">{profile.email}</span>
                </m.span>
              )}
            </AnimatePresence>
          </span>
        </Button>
        <span className="sr-only" aria-live="polite">
          {copied ? `${profile.email} copied to clipboard` : ""}
        </span>
      </div>
    </div>
  );
}
