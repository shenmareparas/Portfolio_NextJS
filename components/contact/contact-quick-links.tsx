"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Copy, Mail, Phone } from "lucide-react";
import { WarmTooltip, WarmTooltipGroup } from "@/components/ui/warm-tooltip";
import { HapticSlot } from "@/components/ui/haptic-slot";
import { RenderedIcon } from "@/components/ui/rendered-icon";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { useToast } from "@/hooks/use-toast";
import { copyText } from "@/lib/clipboard";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

const COPY_EASE = [0.22, 1, 0.36, 1] as const;

export function ContactQuickLinks() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const haptic = useMobileHaptics();
  const { toast } = useToast();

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
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  }, [haptic, toast]);

  return (
    <div className="mt-8 flex flex-col gap-3.5 border-t border-border/60 pt-6">
      <div className="flex flex-wrap items-center gap-2.5 text-sm">
        <div
          className={cn(
            "inline-flex h-10 max-w-full items-center overflow-hidden rounded-xl border border-border/70 bg-muted/25 transition-[border-color,background-color] duration-200 hover:border-foreground/20 hover:bg-muted/45",
            copied && "border-emerald-500/45 bg-emerald-500/10",
          )}
        >
          <a
            href={`mailto:${profile.email}`}
            onClick={() => haptic.trigger("light")}
            className="inline-flex h-full min-w-0 items-center gap-2.5 px-3.5 text-foreground/90 transition-colors hover:text-foreground no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
          >
            <Mail
              className="h-4 w-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <span className="truncate font-mono text-xs sm:text-[13px]">
              {profile.email}
            </span>
          </a>
          <WarmTooltip
            content={copied ? "Copied!" : "Copy email"}
            delay={180}
            side="top"
            className="h-full shrink-0"
          >
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className={cn(
                "inline-flex h-full w-10 shrink-0 items-center justify-center border-l border-border/60 text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary cursor-pointer",
                copied &&
                  "border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <m.svg
                    key="check"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                    initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={
                      reduceMotion ? { opacity: 0 } : { scale: 0.7, opacity: 0 }
                    }
                    transition={{
                      duration: reduceMotion ? 0 : 0.18,
                      ease: COPY_EASE,
                    }}
                  >
                    <m.path
                      d="M5 12.5 L10 17.5 L19 7.5"
                      initial={reduceMotion ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.24,
                        ease: COPY_EASE,
                      }}
                    />
                  </m.svg>
                ) : (
                  <m.span
                    key="copy"
                    className="inline-flex"
                    initial={reduceMotion ? false : { scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { scale: 0.75, opacity: 0 }
                    }
                    transition={{
                      duration: reduceMotion ? 0 : 0.16,
                      ease: COPY_EASE,
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  </m.span>
                )}
              </AnimatePresence>
            </button>
          </WarmTooltip>
        </div>

        <a
          href={`tel:${profile.phone.replace(/\s/g, "")}`}
          onClick={() => haptic.trigger("light")}
          className="inline-flex h-10 items-center gap-2.5 rounded-xl border border-border/70 bg-muted/25 px-3.5 font-mono text-xs sm:text-[13px] text-foreground/90 transition-[border-color,background-color,color] duration-200 hover:border-foreground/20 hover:bg-muted/45 hover:text-foreground no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Phone
            className="h-4 w-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <span>{profile.phone}</span>
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <WarmTooltipGroup delay={180} warmWindow={300}>
          {socials.map((social) => (
            <WarmTooltip key={social.name} content={social.name} side="top">
              <HapticSlot haptic="light">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-muted/25 text-muted-foreground transition-[border-color,background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-muted/60 hover:text-foreground no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <RenderedIcon icon={social.icon} className="h-4 w-4" />
                </a>
              </HapticSlot>
            </WarmTooltip>
          ))}
        </WarmTooltipGroup>
      </div>

      <span className="sr-only" aria-live="polite">
        {copied ? `${profile.email} copied to clipboard` : ""}
      </span>
    </div>
  );
}
