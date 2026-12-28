"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import { SwipeToast } from "@/components/ui/swipe-toast";
import { useActiveToast, dismissToast } from "@/lib/toast-store";

export function Toaster() {
  const toast = useActiveToast();
  if (!toast) return null;
  const { id, title, description, variant, duration } = toast;
  const isSuccess = variant === "success";
  const isError = variant === "destructive";
  const fuseColor = isSuccess
    ? "#22c55e"
    : isError
      ? "#ef4444"
      : "var(--primary)";
  const icon = isSuccess ? (
    <CheckCircle2 aria-hidden="true" />
  ) : isError ? (
    <AlertCircle aria-hidden="true" />
  ) : undefined;

  return (
    <SwipeToast
      key={id}
      title={title}
      description={description}
      icon={icon}

      fuseColor={fuseColor}
      duration={duration ?? 4000}
      fuse="bottom"
      pauseOnHover
      closeButton
      onClose={() => dismissToast(id)}
    />
  );
}
