"use client";

import { useCallback } from "react";
import { useTheme } from "next-themes";
import { profile } from "@/data/profile";
import { showToast } from "@/lib/toast-store";
import { copyText } from "@/lib/clipboard";
import { toggleThemeWithTransition } from "@/lib/theme-transition";

export function useCommandPaletteActions() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = useCallback(() => {
    void toggleThemeWithTransition(setTheme);
  }, [setTheme]);

  const copyEmail = useCallback(async () => {
    const ok = await copyText(profile.email);
    if (!ok) {
      showToast({
        title: "Copy failed",
        description: `Reach me directly at ${profile.email}`,
        variant: "destructive",
      });
      return;
    }
    showToast({
      title: "Email copied",
      description: `${profile.email} copied to clipboard.`,
      variant: "success",
    });
  }, []);

  const copyPhone = useCallback(async () => {
    const ok = await copyText(profile.phone);
    if (!ok) {
      showToast({
        title: "Copy failed",
        description: `Reach me directly at ${profile.phone}`,
        variant: "destructive",
      });
      return;
    }
    showToast({
      title: "Phone number copied",
      description: `${profile.phone} copied to clipboard.`,
      variant: "success",
    });
  }, []);

  const copyCurrentUrl = useCallback(async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const ok = url ? await copyText(url) : false;
    if (!ok) {
      showToast({
        title: "Copy failed",
        description: "Unable to copy the current page link.",
        variant: "destructive",
      });
      return;
    }
    showToast({
      title: "Link copied",
      description: "Current page URL copied to clipboard.",
      variant: "success",
    });
  }, []);

  return {
    resolvedTheme,
    toggleTheme,
    copyEmail,
    copyPhone,
    copyCurrentUrl,
  };
}
