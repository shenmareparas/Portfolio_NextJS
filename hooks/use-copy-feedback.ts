"use client";

import { useState, useEffect } from "react";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { copyText } from "@/lib/clipboard";
import { showToast } from "@/lib/toast-store";

export function useCopyFeedback({
  resetMs = 2000,
  feedback = "success",
}: { resetMs?: number; feedback?: "selection" | "success" } = {}) {
  const [confirmation, setConfirmation] = useState(0);
  const { trigger } = useMobileHaptics();
  useEffect(() => {
    if (!confirmation) return;
    const timer = setTimeout(() => setConfirmation(0), resetMs);
    return () => clearTimeout(timer);
  }, [confirmation, resetMs]);

  async function copy(value: string, failureMessage?: string) {
    if (!(await copyText(value))) {
      setConfirmation(0);
      trigger("error");
      showToast({
        title: "Copy failed",
        description: failureMessage,
        variant: "destructive",
      });
      return;
    }
    trigger(feedback);
    setConfirmation((count) => count + 1);
  }

  return { copied: confirmation > 0, copy };
}
