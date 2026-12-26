export type TokenKind =
  | "comment"
  | "string"
  | "keyword"
  | "boolean"
  | "number"
  | "tag"
  | "function"
  | "plain";

export interface CodeToken {
  kind: TokenKind;
  value: string;
  key: string;
}

const KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "return",
  "import",
  "from",
  "export",
  "default",
  "function",
  "async",
  "await",
  "if",
  "else",
  "for",
  "of",
  "in",
  "type",
  "interface",
  "extends",
  "new",
  "typeof",
  "as",
  "try",
  "catch",
  "throw",
]);

const BOOLEANS = new Set(["true", "false", "null", "undefined"]);

const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][A-Za-z0-9._-]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b(?=\s*\()|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

export function tokenizeCode(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  TOKEN_REGEX.lastIndex = 0;
  while ((match = TOKEN_REGEX.exec(code)) !== null) {
    const start = match.index;
    if (start > lastIndex) {
      tokens.push({
        kind: "plain",
        value: code.slice(lastIndex, start),
        key: `p-${lastIndex}`,
      });
    }

    const value = match[0];
    let kind: TokenKind = "plain";

    if (value.startsWith("//") || value.startsWith("/*")) {
      kind = "comment";
    } else if (
      value.startsWith('"') ||
      value.startsWith("'") ||
      value.startsWith("`")
    ) {
      kind = "string";
    } else if (value.startsWith("<")) {
      kind = "tag";
    } else if (/^\d/.test(value)) {
      kind = "number";
    } else if (BOOLEANS.has(value)) {
      kind = "boolean";
    } else if (KEYWORDS.has(value)) {
      kind = "keyword";
    } else if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(value)) {
      const after = code.slice(start + value.length);
      if (/^\s*\(/.test(after)) {
        kind = "function";
      }
    }

    tokens.push({ kind, value, key: `${kind}-${start}` });
    lastIndex = start + value.length;
  }

  if (lastIndex < code.length) {
    tokens.push({
      kind: "plain",
      value: code.slice(lastIndex),
      key: `p-${lastIndex}`,
    });
  }

  return tokens;
}

export const TOKEN_CLASS_MAP: Record<TokenKind, string> = {
  comment: "italic text-muted-foreground",
  string: "text-emerald-700 dark:text-emerald-400",
  keyword: "text-violet-700 dark:text-violet-400",
  boolean: "text-sky-700 dark:text-sky-400",
  number: "text-amber-700 dark:text-amber-400",
  tag: "text-rose-700 dark:text-rose-400",
  function: "text-blue-700 dark:text-blue-400",
  plain: "text-foreground",
};
