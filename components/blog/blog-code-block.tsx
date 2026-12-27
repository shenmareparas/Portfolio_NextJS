"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Copy, FileCode2, Terminal, WrapText } from "lucide-react";
import { COPY_EASE, CopyCheckmark } from "@/components/ui/copy-checkmark";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";
import type { BlogCodeBlock as BlogCodeBlockProps } from "@/types/blog";
import {
  type CodeToken,
  TOKEN_CLASS_MAP,
  formatLanguageLabel,
  isShellLanguage,
  tokenizeCodeLines,
} from "./blog-code-highlight";

const COPY_RESET_MS = 2000;

interface CodeBlockHeaderProps {
  language: string;
  filename?: string;
  wrapped: boolean;
  copied: boolean;
  reduceMotion: boolean;
  onToggleWrap: () => void;
  onCopy: () => void;
}

function CodeBlockHeader({
  language,
  filename,
  wrapped,
  copied,
  reduceMotion,
  onToggleWrap,
  onCopy,
}: CodeBlockHeaderProps) {
  const languageLabel = formatLanguageLabel(language);
  const HeaderIcon = isShellLanguage(language) ? Terminal : FileCode2;

  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-muted/60 px-3.5 py-2 dark:bg-white/[0.03]">
      <div className="flex min-w-0 items-center gap-2">
        <HeaderIcon
          className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        {filename ? (
          <>
            <span className="truncate font-mono text-xs font-medium text-foreground">
              {filename}
            </span>
            <span className="hidden shrink-0 rounded-md border border-border/70 bg-background px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-muted-foreground sm:inline-flex">
              {language}
            </span>
          </>
        ) : (
          <span className="truncate font-mono text-xs font-medium text-muted-foreground">
            {languageLabel}
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleWrap}
          aria-pressed={wrapped}
          aria-label={wrapped ? "Disable word wrap" : "Enable word wrap"}
          title={wrapped ? "Disable word wrap" : "Enable word wrap"}
          className={cn(
            "inline-flex h-7 w-7 items-center justify-center rounded-lg border transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer",
            wrapped
              ? "border-border bg-background text-foreground"
              : "border-transparent text-muted-foreground hover:border-border/70 hover:bg-background/80 hover:text-foreground",
          )}
        >
          <WrapText className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <CodeCopyButton
          copied={copied}
          reduceMotion={reduceMotion}
          onCopy={onCopy}
        />
      </div>
    </div>
  );
}

interface CodeCopyButtonProps {
  copied: boolean;
  reduceMotion: boolean;
  onCopy: () => void;
}

function CodeCopyButton({ copied, reduceMotion, onCopy }: CodeCopyButtonProps) {
  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={copied ? "Code copied" : "Copy code snippet"}
      aria-live="polite"
      className={cn(
        "inline-flex h-7 shrink-0 items-center overflow-hidden rounded-lg border px-2.5 text-xs font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer",
        copied
          ? "border-emerald-500/45 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          : "border-border/70 bg-background text-muted-foreground hover:border-border hover:text-foreground",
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
              initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.94 }}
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
              initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.94 }}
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
  );
}

interface CodeLineProps {
  tokens: CodeToken[];
  lineNumber: number;
  showLineNumbers: boolean;
  isHighlighted: boolean;
  isLastLine: boolean;
  wrapped: boolean;
}

function CodeLine({
  tokens,
  lineNumber,
  showLineNumbers,
  isHighlighted,
  isLastLine,
  wrapped,
}: CodeLineProps) {
  return (
    <span
      className={cn(
        "table-row",
        isHighlighted && "bg-primary/[0.06] dark:bg-white/[0.06]",
      )}
    >
      {showLineNumbers && (
        <span
          aria-hidden="true"
          className={cn(
            "table-cell w-px select-none border-l-2 py-0.5 pl-3 pr-3.5 text-right align-top tabular-nums text-xs text-muted-foreground",
            isHighlighted
              ? "border-primary text-foreground"
              : "border-transparent",
          )}
        >
          {lineNumber}
        </span>
      )}
      <span
        className={cn(
          "table-cell py-0.5 pr-4 align-top",
          showLineNumbers ? "pl-0" : "border-l-2 pl-4",
          !showLineNumbers &&
            (isHighlighted ? "border-primary" : "border-transparent"),
          wrapped ? "whitespace-pre-wrap break-words" : "whitespace-pre",
        )}
      >
        {tokens.length > 0
          ? tokens.map((token) =>
              token.kind === "plain" ? (
                token.value
              ) : (
                <span key={token.key} className={TOKEN_CLASS_MAP[token.kind]}>
                  {token.value}
                </span>
              ),
            )
          : " "}
        {!isLastLine ? "\n" : null}
      </span>
    </span>
  );
}

export function BlogCodeBlock({
  code,
  language,
  filename,
  caption,
  showLineNumbers,
  highlightLines,
}: BlogCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [wrapped, setWrapped] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const { trigger } = useMobileHaptics();

  const lines = useMemo(
    () => tokenizeCodeLines(code, language),
    [code, language],
  );
  const highlightedSet = useMemo(
    () => new Set(highlightLines ?? []),
    [highlightLines],
  );
  const displayLineNumbers = showLineNumbers ?? lines.length > 1;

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

  const handleToggleWrap = () => {
    trigger("selection");
    setWrapped((prev) => !prev);
  };

  return (
    <figure className="space-y-2.5 pt-1">
      <div className="overflow-hidden rounded-xl border border-border/80 bg-[#fafafa] shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-border/80 dark:bg-[#111113] dark:shadow-none">
        <CodeBlockHeader
          language={language}
          filename={filename}
          wrapped={wrapped}
          copied={copied}
          reduceMotion={reduceMotion}
          onToggleWrap={handleToggleWrap}
          onCopy={handleCopy}
        />

        <pre
          className={cn(
            "py-3.5 font-mono text-[13px] leading-[1.7] text-foreground sm:text-[13.5px] [scrollbar-width:thin]",
            wrapped ? "overflow-x-hidden" : "overflow-x-auto",
          )}
        >
          <code className={`table w-full border-collapse language-${language}`}>
            {lines.map((lineTokens, lineIndex) => (
              <CodeLine
                key={`line-${lineIndex + 1}`}
                tokens={lineTokens}
                lineNumber={lineIndex + 1}
                showLineNumbers={displayLineNumbers}
                isHighlighted={highlightedSet.has(lineIndex + 1)}
                isLastLine={lineIndex === lines.length - 1}
                wrapped={wrapped}
              />
            ))}
          </code>
        </pre>
      </div>
      {caption && (
        <figcaption className="px-0.5 text-xs leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
