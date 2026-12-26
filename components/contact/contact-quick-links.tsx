"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { WarmTooltip, WarmTooltipGroup } from "@/components/ui/warm-tooltip";
import { HapticSlot } from "@/components/ui/haptic-slot";
import { RenderedIcon } from "@/components/ui/rendered-icon";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { useToast } from "@/hooks/use-toast";
import { copyText } from "@/lib/clipboard";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

export function ContactQuickLinks() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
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
    <div className="mt-8 flex flex-col gap-4 border-t border-border/60 pt-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <div className="inline-flex items-center gap-1.5 min-w-0">
          <a
            href={`mailto:${profile.email}`}
            onClick={() => haptic.trigger("light")}
            className="inline-flex items-center gap-2 truncate rounded-sm text-muted-foreground transition-colors hover:text-foreground no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{profile.email}</span>
          </a>
          <WarmTooltip
            content={copied ? "Copied" : "Copy email"}
            delay={200}
            side="top"
          >
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
            >
              <span className="inline-grid place-items-center">
                <Copy
                  aria-hidden="true"
                  className={cn(
                    "col-start-1 row-start-1 h-3.5 w-3.5 transition-[opacity,transform] duration-200 motion-reduce:transition-none",
                    copied ? "scale-75 opacity-0" : "scale-100 opacity-100",
                  )}
                />
                <Check
                  aria-hidden="true"
                  className={cn(
                    "col-start-1 row-start-1 h-3.5 w-3.5 text-foreground transition-[opacity,transform] duration-200 motion-reduce:transition-none",
                    copied ? "scale-100 opacity-100" : "scale-75 opacity-0",
                  )}
                />
              </span>
            </button>
          </WarmTooltip>
        </div>

        <a
          href={`tel:${profile.phone.replace(/\s/g, "")}`}
          onClick={() => haptic.trigger("light")}
          className="inline-flex items-center gap-2 rounded-sm text-muted-foreground transition-colors hover:text-foreground no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{profile.phone}</span>
        </a>
      </div>

      <div className="flex items-center gap-2">
        <WarmTooltipGroup delay={200} warmWindow={300}>
          {socials.map((social) => (
            <WarmTooltip key={social.name} content={social.name} side="top">
              <HapticSlot haptic="light">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
