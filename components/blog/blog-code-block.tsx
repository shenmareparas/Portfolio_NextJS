"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Copy } from "lucide-react";
import { COPY_EASE, CopyCheckmark } from "@/components/ui/copy-checkmark";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";
import type { BlogCodeBlock as BlogCodeBlockProps } from "@/types/blog";
import { TOKEN_CLASS_MAP, tokenizeCode } from "./blog-code-highlight";

const COPY_RESET_MS = 2000;

export function BlogCodeBlock({
  code,
  language,
  filename,
  caption,
}: BlogCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const { trigger } = useMobileHaptics();
  const tokens = useMemo(() => tokenizeCode(code), [code]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyText(code);
    if (!ok) return;

    trigger("selection");
    setCopied(true);
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, COPY_RESET_MS);
  };

  return (
    <figure className="space-y-2 pt-1">
      <div className="overflow-hidden rounded-xl border border-border/60 bg-muted/40">
        <div className="flex items-center justify-between gap-3 border-b border-border/60 bg-muted/50 px-4 py-2">
          <span className="truncate font-mono text-xs text-muted-foreground">
            {filename ?? language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Code copied" : "Copy code snippet"}
            aria-live="polite"
            className={cn(
              "inline-flex shrink-0 items-center overflow-hidden rounded-lg border px-2.5 py-1 text-xs font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer",
              copied
                ? "border-emerald-500/45 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-border/60 bg-background text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="inline-grid items-center justify-items-center">
              <span
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Copy className="h-3.5 w-3.5 shrink-0" />
                <span>Copied!</span>
              </span>
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <m.span
                    key="copied"
                    aria-hidden="true"
                    className="col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap"
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 8, scale: 0.94 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8, scale: 0.94 }
                    }
                    transition={{
                      duration: reduceMotion ? 0 : 0.2,
                      ease: COPY_EASE,
                    }}
                  >
                    <CopyCheckmark
                      reduceMotion={reduceMotion}
                      className="text-emerald-600 dark:text-emerald-400"
                    />
                    <span className="font-medium text-emerald-700 dark:text-emerald-300">
                      Copied!
                    </span>
                  </m.span>
                ) : (
                  <m.span
                    key="copy"
                    aria-hidden="true"
                    className="col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap"
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 8, scale: 0.94 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8, scale: 0.94 }
                    }
                    transition={{
                      duration: reduceMotion ? 0 : 0.18,
                      ease: COPY_EASE,
                    }}
                  >
                    <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Copy</span>
                  </m.span>
                )}
              </AnimatePresence>
            </span>
          </button>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-foreground">
          <code className={`language-${language}`}>
            {tokens.map((token) =>
              token.kind === "plain" ? (
                token.value
              ) : (
                <span key={token.key} className={TOKEN_CLASS_MAP[token.kind]}>
                  {token.value}
                </span>
              ),
            )}
          </code>
        </pre>
      </div>
      {caption && (
        <figcaption className="text-xs leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
