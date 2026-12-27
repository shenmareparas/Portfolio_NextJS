import Link from "next/link";
import type { ReactNode } from "react";

const INLINE_TOKEN_PATTERN =
  /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\)|\b(?:Cmd|Ctrl|Shift|Alt|Option|Opt)(?:\+(?:Cmd|Ctrl|Shift|Alt|Option|Opt|[A-Za-z0-9]|Esc|Enter|Tab|Space))+\b)/g;

const KBD_CLASS_NAME =
  "inline-flex items-center justify-center rounded-md border border-border/80 bg-muted/80 px-1.5 py-0.5 align-baseline font-mono text-[0.8em] font-medium leading-none text-foreground shadow-[0_1px_0_var(--border)]";

const KEY_SYMBOL_MAP: Record<string, { symbol: string; label: string }> = {
  Cmd: { symbol: "⌘", label: "Command" },
  Option: { symbol: "⌥", label: "Option" },
  Opt: { symbol: "⌥", label: "Option" },
  Shift: { symbol: "⇧", label: "Shift" },
  Enter: { symbol: "↵", label: "Enter" },
};

const LINK_CLASS_NAME =
  "font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm";

function isSafeRelativePath(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

function isSafeHttpUrl(href: string): boolean {
  return href.startsWith("https://") || href.startsWith("http://");
}

export function renderBlogInlineText(text: string): ReactNode[] {
  const parts = text.split(INLINE_TOKEN_PATTERN);
  const seen = new Map<string, number>();

  return parts.map((part) => {
    const count = (seen.get(part) ?? 0) + 1;
    seen.set(part, count);
    const key = count === 1 ? part : `${part}-${count}`;

    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={key} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("==") && part.endsWith("==") && part.length >= 4) {
      return (
        <mark
          key={key}
          className="rounded-sm bg-[color-mix(in_srgb,var(--blog-accent,var(--foreground))_16%,transparent)] px-1 py-0.5 font-medium text-foreground dark:bg-[color-mix(in_srgb,var(--blog-accent,var(--foreground))_26%,transparent)]"
        >
          {part.slice(2, -2)}
        </mark>
      );
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={key}
          className="rounded-md border border-border/60 bg-muted/70 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (
      /^(?:Cmd|Ctrl|Shift|Alt|Option|Opt)(?:\+(?:Cmd|Ctrl|Shift|Alt|Option|Opt|[A-Za-z0-9]|Esc|Enter|Tab|Space))+$/.test(
        part,
      )
    ) {
      const keys = part.split("+");
      return (
        <span key={key} className="inline-flex items-center gap-0.5">
          {keys.map((k) => {
            const mapped = KEY_SYMBOL_MAP[k];
            return (
              <kbd
                key={`${key}-${k}`}
                className={KBD_CLASS_NAME}
                aria-label={mapped?.label}
              >
                {mapped ? mapped.symbol : k}
              </kbd>
            );
          })}
        </span>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (isSafeRelativePath(href)) {
        return (
          <Link key={key} href={href} className={LINK_CLASS_NAME}>
            {label}
          </Link>
        );
      }
      if (isSafeHttpUrl(href)) {
        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS_NAME}
          >
            {label}
          </a>
        );
      }
    }

    return part;
  });
}
