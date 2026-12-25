"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/config";
import { useToast } from "@/hooks/use-toast";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";

async function copyText(value: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall through to legacy textarea fallback
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function FooterCta() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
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
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {profile.title}
        </p>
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
          className="h-11 rounded-full px-5 font-mono text-xs sm:text-sm transition-[border-color,background-color,color] duration-200"
        >
          <span className="inline-grid place-items-center overflow-hidden">
            <span
              aria-hidden={copied}
              className={`col-start-1 row-start-1 inline-flex items-center transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                copied
                  ? "pointer-events-none -translate-y-1 scale-95 opacity-0"
                  : "translate-y-0 scale-100 opacity-100"
              }`}
            >
              <Copy
                className="mr-2 h-4 w-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="truncate">{profile.email}</span>
            </span>
            <span
              aria-hidden={!copied}
              className={`col-start-1 row-start-1 inline-flex items-center transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                copied
                  ? "translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none translate-y-1 scale-95 opacity-0"
              }`}
            >
              <Check
                className="mr-2 h-4 w-4 shrink-0 text-foreground"
                aria-hidden="true"
              />
              <span>Copied email</span>
            </span>
          </span>
        </Button>
        <span className="sr-only" aria-live="polite">
          {copied ? `${profile.email} copied to clipboard` : ""}
        </span>
      </div>
    </div>
  );
}
