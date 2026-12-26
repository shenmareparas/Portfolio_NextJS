import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactConfig } from "@/data/contact";

interface ContactFormStatusProps {
  onDismiss: () => void;
}

export function ContactFormStatus({ onDismiss }: ContactFormStatusProps) {
  return (
    <div
      role="status"
      className="mb-6 flex flex-col gap-3 rounded-xl border border-border bg-secondary/70 p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2
          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
          aria-hidden="true"
        />
        <div className="space-y-0.5">
          <p className="text-sm font-medium text-foreground">
            Thanks! Your message has been sent.
          </p>
          <p className="text-xs text-muted-foreground">
            I typically reply{" "}
            {contactConfig.availability.responseTime.toLowerCase()}.
          </p>
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onDismiss}
        className="w-fit shrink-0 rounded-xl"
      >
        Dismiss
      </Button>
    </div>
  );
}
