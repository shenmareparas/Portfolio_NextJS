"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { WarmTooltip } from "@/components/ui/warm-tooltip";

import { cn } from "@/lib/utils";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";

interface ContactCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  className?: string;
}

export function ContactCard({
  icon,
  label,
  value,
  href,
  className,
}: ContactCardProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const haptic = useMobileHaptics();

  const onCopy = async () => {
    let copied = true;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        throw new Error("Clipboard API not available");
      }
    } catch {
      // Fallback for non-secure contexts (http)
      const textArea = document.createElement("textarea");
      textArea.value = value;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        copied = document.execCommand("copy");
      } catch (e) {
        copied = false;
        console.error("Copy failed", e);
      }
      textArea.remove();
    }

    if (copied) {
      setHasCopied(true);
      setTimeout(() => {
        setHasCopied(false);
      }, 2000);
    } else {
      haptic.trigger("error");
    }
  };

  return (
    <div
      className={cn(
        "group relative rounded-lg border bg-card text-card-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground",
        className,
      )}
    >
      <a
        href={href}
        onClick={() => {
          haptic.trigger("light");
          onCopy();
        }}
        className="flex items-center gap-4 p-4 pr-14 w-full cursor-copy"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium">{label}</p>
          <p className="text-sm text-muted-foreground truncate">{value}</p>
        </div>
      </a>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10">
        <WarmTooltip
          content={hasCopied ? "Copied" : "Copy to clipboard"}
          delay={0}
          side="top"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              haptic.trigger("success");
              onCopy();
            }}
            className="p-3 rounded-md hover:bg-background/50 text-muted-foreground transition-colors touch-manipulation"
            aria-label="Copy to clipboard"
          >
            {hasCopied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </WarmTooltip>
      </div>
    </div>
  );
}
