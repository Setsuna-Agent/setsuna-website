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
  const timer = useRef<number>(undefined);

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
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.clearTimeout(timer.current);
    };
  }, []);

  function closeMenu() {
    if (!menu.current?.open) return;
    menu.current.open = false;
    menu.current.querySelector("summary")?.focus({ preventScroll: true });
  }

  async function copy(format: Format) {
    closeMenu();
    const article = document.getElementById("main");
    if (!article) return;
    const value = format === "markdown" ? markdown : articleText(article);
    const id = ++request.current;
    window.clearTimeout(timer.current);
    setCopied(undefined);
    try {
      await navigator.clipboard.writeText(value);
      if (id !== request.current || !menu.current) return;
      setCopied(format);
      timer.current = window.setTimeout(() => setCopied(undefined), 2400);
    } catch {
      if (id === request.current && menu.current) setManual(value);
    }
  }

  return (
    <div className="wiki-article-copy">
      <details
        ref={menu}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeMenu();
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
            </button>
          ))}
        </div>
      </details>
      <div role="status" className="wiki-copy-toast">
        {copied && (
          <>
            <Check size={16} aria-hidden="true" />
            {copied === "text" ? "全文已复制" : "Markdown 已复制"}
          </>
        )}
      </div>
      {manual !== undefined && (
        <dialog
          className="wiki-manual-copy"
          aria-label="手动复制"
          ref={(dialog) => {
            if (dialog && !dialog.open) {
              dialog.showModal();
              const input = dialog.querySelector("textarea");
              input?.focus();
              input?.select();
            }
          }}
          onClose={() => setManual(undefined)}
        >
          <label>
            请手动复制
            <textarea readOnly value={manual} />
          </label>
          <form method="dialog">
            <button>关闭</button>
          </form>
        </dialog>
      )}
    </div>
  );
}
