"use client";

import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/config";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";

export function FooterMetaBar() {
  const haptic = useMobileHaptics();

  const handleBackToTop = () => {
    haptic.trigger("light");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-4 border-t border-border/50 pt-6 md:flex-row md:items-center md:justify-between">
      <p className="text-center text-xs text-muted-foreground md:text-left">
        {siteConfig.footer.copyright}
      </p>

      <div className="hidden justify-end md:flex">
        <button
          type="button"
          onClick={handleBackToTop}
          className="group inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}
