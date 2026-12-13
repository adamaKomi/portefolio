"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { useT } from "@/shared/i18n";
import type { ContentBlock } from "../data/posts";

/** Rend les blocs structurés d'un article. */
export function ContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="flex min-w-0 flex-col gap-5">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return (
              <h3 key={i} className="mt-6 font-display text-2xl font-semibold tracking-tight">
                {block.text}
              </h3>
            );
          case "paragraph":
            return (
              <p key={i} className="text-[1.05rem] leading-relaxed text-pretty">
                {block.text}
              </p>
            );
          case "code":
            return <CodeBlock key={i} code={block.code} language={block.language} />;
          case "list":
            return (
              <ul key={i} className="flex list-disc flex-col gap-2 pl-5 marker:text-primary">
                {block.items.map((item, j) => (
                  <li key={j} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "default",
  "class",
  "interface",
  "type",
  "extends",
  "implements",
  "override",
  "constructor",
  "public",
  "private",
  "protected",
  "readonly",
  "static",
  "async",
  "await",
  "return",
  "if",
  "else",
  "for",
  "of",
  "in",
  "throw",
  "new",
  "const",
  "let",
  "var",
  "void",
  "null",
  "undefined",
  "true",
  "false",
  "this",
  "super",
  "typeof",
  "boolean",
  "number",
  "string",
]);

const TOKEN_RE =
  /(\/\/.*$|\/\*[\s\S]*?\*\/|`(?:\\.|[^`])*`|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/gm;

function highlightLine(line: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    let className: string | undefined;

    if (token.startsWith("//") || token.startsWith("/*")) {
      className = "italic text-muted-foreground";
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith("`")) {
      className = "text-[oklch(0.42_0.09_165)] dark:text-[oklch(0.76_0.09_165)]";
    } else if (token.startsWith("@") || KEYWORDS.has(token)) {
      className = "font-medium text-primary";
    } else if (/^\d/.test(token)) {
      className = "text-primary/85";
    } else if (/^[A-Z][A-Za-z0-9_]*$/.test(token)) {
      className = "font-medium text-foreground";
    }

    nodes.push(
      className ? (
        <span key={key++} className={className}>
          {token}
        </span>
      ) : (
        token
      )
    );

    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : [" "];
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const t = useT();
  const [copied, setCopied] = React.useState(false);

  const lines = React.useMemo(() => code.replace(/\n$/, "").split("\n"), [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* presse-papiers indisponible */
    }
  };

  return (
    <div className="my-2 overflow-hidden rounded-none border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <span className="font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? t("blog.code.copied") : t("blog.code.copy")}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-primary" aria-hidden="true" />
              <span className="text-primary">{t("blog.code.copied")}</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              <span>{t("blog.code.copy")}</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto py-4 pr-4 font-mono text-[13px] leading-relaxed">
        <code>
          {lines.map((line, idx) => (
            <span key={idx} className="table-row">
              <span
                aria-hidden="true"
                className="table-cell w-10 pr-4 pl-4 text-right text-[11px] text-muted-foreground/45 select-none tabular-nums"
              >
                {idx + 1}
              </span>
              <span className="table-cell whitespace-pre">{highlightLine(line)}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
