"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import { SwipeToast } from "@/components/ui/swipe-toast";
import { useToast } from "@/hooks/use-toast";

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <>
      {toasts.map(({ id, title, description, variant, open, duration }) => {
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
            open={open !== false}
            fuseColor={fuseColor}
            duration={duration ?? 4000}
            fuse="bottom"
            pauseOnHover
            closeButton
            onClose={() => dismiss(id)}
          />
        );
      })}
    </>
  );
}
