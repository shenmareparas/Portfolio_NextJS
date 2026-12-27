export type TokenKind =
  | "comment"
  | "string"
  | "keyword"
  | "boolean"
  | "number"
  | "tag"
  | "function"
  | "flag"
  | "prompt"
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
  "while",
  "switch",
  "case",
  "break",
  "continue",
  "type",
  "interface",
  "class",
  "extends",
  "implements",
  "readonly",
  "new",
  "typeof",
  "instanceof",
  "keyof",
  "as",
  "try",
  "catch",
  "finally",
  "throw",
  "void",
]);

const BOOLEANS = new Set(["true", "false", "null", "undefined"]);

const LANGUAGE_LABELS: Record<string, string> = {
  ts: "TypeScript",
  typescript: "TypeScript",
  tsx: "TSX",
  js: "JavaScript",
  javascript: "JavaScript",
  jsx: "JSX",
  css: "CSS",
  html: "HTML",
  json: "JSON",
  md: "Markdown",
  mdx: "MDX",
  sh: "Shell",
  bash: "Bash",
  zsh: "Zsh",
  shell: "Shell",
  sql: "SQL",
  py: "Python",
  python: "Python",
  dart: "Dart",
  yaml: "YAML",
  yml: "YAML",
  diff: "Diff",
};

const SHELL_LANGUAGES = new Set(["sh", "bash", "zsh", "shell", "terminal"]);

const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][A-Za-z0-9._-]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b(?=\s*\()|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

export function formatLanguageLabel(language: string): string {
  const normalized = language.trim().toLowerCase();
  return LANGUAGE_LABELS[normalized] ?? language.toUpperCase();
}

export function isShellLanguage(language: string): boolean {
  return SHELL_LANGUAGES.has(language.trim().toLowerCase());
}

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

const SHELL_TOKEN_REGEX =
  /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|&&|\|\||[|;>]+|(?<=^|\s)--?[A-Za-z0-9][A-Za-z0-9_-]*|\$[A-Za-z_][A-Za-z0-9_]*|\$\{[^}]+\}|^\s*\$\s|\b\d+(?:\.\d+)?\b|[A-Za-z0-9_./:-]+)/gm;

function tokenizeShellCode(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let lastIndex = 0;
  let expectCommand = true;
  let match: RegExpExecArray | null;

  SHELL_TOKEN_REGEX.lastIndex = 0;
  while ((match = SHELL_TOKEN_REGEX.exec(code)) !== null) {
    const start = match.index;
    if (start > lastIndex) {
      const gap = code.slice(lastIndex, start);
      if (gap.includes("\n")) {
        expectCommand = true;
      }
      tokens.push({ kind: "plain", value: gap, key: `sp-${lastIndex}` });
    }

    const value = match[0];
    let kind: TokenKind = "plain";

    if (value.startsWith("#")) {
      kind = "comment";
    } else if (value.startsWith('"') || value.startsWith("'")) {
      kind = "string";
      expectCommand = false;
    } else if (/^\s*\$\s$/.test(value)) {
      kind = "prompt";
      expectCommand = true;
    } else if (/^(&&|\|\||[|;>]+)$/.test(value)) {
      kind = "keyword";
      expectCommand = true;
    } else if (value.startsWith("-")) {
      kind = "flag";
      expectCommand = false;
    } else if (value.startsWith("$")) {
      kind = "boolean";
      expectCommand = false;
    } else if (/^\d/.test(value)) {
      kind = "number";
      expectCommand = false;
    } else if (expectCommand) {
      kind = "function";
      expectCommand = false;
    }

    tokens.push({ kind, value, key: `s-${kind}-${start}` });
    lastIndex = start + value.length;
  }

  if (lastIndex < code.length) {
    tokens.push({
      kind: "plain",
      value: code.slice(lastIndex),
      key: `sp-${lastIndex}`,
    });
  }

  return tokens;
}

/**
 * Splits tokenized code into per-line token arrays while preserving
 * token kinds across multi-line comments and template strings.
 */
export function tokenizeCodeLines(
  code: string,
  language?: string,
): CodeToken[][] {
  const tokens =
    language && isShellLanguage(language)
      ? tokenizeShellCode(code)
      : tokenizeCode(code);
  const lines: CodeToken[][] = [[]];

  for (const token of tokens) {
    const segments = token.value.split("\n");
    for (let i = 0; i < segments.length; i++) {
      if (i > 0) {
        lines.push([]);
      }
      const segment = segments[i];
      if (segment.length > 0) {
        lines[lines.length - 1].push({
          kind: token.kind,
          value: segment,
          key: `${token.key}-l${i}`,
        });
      }
    }
  }

  return lines;
}

export const TOKEN_CLASS_MAP: Record<TokenKind, string> = {
  comment: "italic text-muted-foreground",
  string: "text-emerald-700 dark:text-emerald-400",
  keyword: "text-violet-700 dark:text-violet-400",
  boolean: "text-sky-700 dark:text-sky-400",
  number: "text-amber-700 dark:text-amber-400",
  tag: "text-rose-700 dark:text-rose-400",
  function: "text-blue-700 dark:text-blue-400",
  flag: "text-amber-700 dark:text-amber-400",
  prompt: "select-none font-medium text-muted-foreground",
  plain: "text-foreground",
};
