"use client";

import { useCallback } from "react";
import { useTheme } from "next-themes";
import { profile } from "@/data/profile";
import { useToast } from "@/hooks/use-toast";
import { copyText } from "@/lib/clipboard";

export function useCommandPaletteActions() {
  const { resolvedTheme, setTheme } = useTheme();
  const { toast } = useToast();

  const toggleTheme = useCallback(() => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    if (document.startViewTransition) {
      document.startViewTransition(() => {
        setTheme(nextTheme);
      });
    } else {
      setTheme(nextTheme);
    }
  }, [resolvedTheme, setTheme]);

  const copyEmail = useCallback(async () => {
    const ok = await copyText(profile.email);
    if (!ok) {
      toast({
        title: "Copy failed",
        description: `Reach me directly at ${profile.email}`,
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Email copied",
      description: `${profile.email} copied to clipboard.`,
      variant: "success",
    });
  }, [toast]);

  const copyPhone = useCallback(async () => {
    const ok = await copyText(profile.phone);
    if (!ok) {
      toast({
        title: "Copy failed",
        description: `Reach me directly at ${profile.phone}`,
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Phone number copied",
      description: `${profile.phone} copied to clipboard.`,
      variant: "success",
    });
  }, [toast]);

  const copyCurrentUrl = useCallback(async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const ok = url ? await copyText(url) : false;
    if (!ok) {
      toast({
        title: "Copy failed",
        description: "Unable to copy the current page link.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Link copied",
      description: "Current page URL copied to clipboard.",
      variant: "success",
    });
  }, [toast]);

  return {
    resolvedTheme,
    toggleTheme,
    copyEmail,
    copyPhone,
    copyCurrentUrl,
  };
}
