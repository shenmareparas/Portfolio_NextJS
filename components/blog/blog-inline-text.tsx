import Link from "next/link";
import type { ReactNode } from "react";

const INLINE_TOKEN_PATTERN =
  /(`[^`]+`|\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\))/g;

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

    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={key}
          className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-foreground"
        >
          {part.slice(1, -1)}
        </code>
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
