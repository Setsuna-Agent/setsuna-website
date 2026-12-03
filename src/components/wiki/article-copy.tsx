"use client";

import { Check, ChevronDown, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { articleText } from "./article-text";

const labels = { text: "复制全文", markdown: "复制 Markdown" } as const;
type Format = keyof typeof labels;

export function ArticleCopy({ markdown }: { markdown: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const [copied, setCopied] = useState<Format>();
  const [manual, setManual] = useState<string>();
  const request = useRef(0);

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (
        menu.current?.open &&
        event.target instanceof Node &&
        !menu.current.contains(event.target)
      )
        menu.current.open = false;
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  async function copy(format: Format) {
    const article = document.getElementById("main");
    if (!article) return;
    const value = format === "markdown" ? markdown : articleText(article);
    const id = ++request.current;
    setCopied(undefined);
    setManual(undefined);
    try {
      await navigator.clipboard.writeText(value);
      if (id === request.current && menu.current?.open) setCopied(format);
    } catch {
      if (id === request.current && menu.current?.open) setManual(value);
    }
  }

  return (
    <details
      ref={menu}
      className="wiki-article-copy"
      onToggle={(event) => {
        if (!event.currentTarget.open) {
          request.current++;
          setCopied(undefined);
          setManual(undefined);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          menu.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="复制文章" title="复制文章">
        <Copy size={15} aria-hidden="true" />
        复制
        <ChevronDown size={13} aria-hidden="true" />
      </summary>
      <div className="wiki-copy-options" role="group" aria-label="复制格式">
        {(Object.keys(labels) as Format[]).map((format) => (
          <button key={format} type="button" onClick={() => copy(format)}>
            {labels[format]}
            {copied === format && <Check size={15} aria-hidden="true" />}
          </button>
        ))}
        <span role="status" className="sr-only">
          {copied && labels[copied] + "成功"}
        </span>
        {manual !== undefined && (
          <label>
            请手动复制
            <textarea
              readOnly
              value={manual}
              ref={(input) => {
                if (input) {
                  input.focus();
                  input.select();
                }
              }}
            />
          </label>
        )}
      </div>
    </details>
  );
}
