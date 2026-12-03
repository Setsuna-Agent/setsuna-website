"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { wikiPath, withBasePath } from "@/lib/paths";
import { searchWiki, type SearchSection } from "@/lib/wiki-search";

export function WikiSearch({ version }: { version: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const resultList = useRef<HTMLUListElement>(null);
  const request = useRef<Promise<SearchSection[]> | null>(null);
  const [sections, setSections] = useState<SearchSection[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "failed">(
    "idle",
  );

  const open = useCallback(async () => {
    if (!dialog.current?.open) dialog.current?.showModal();
    input.current?.focus();
    if (!request.current) {
      setStatus("loading");
      request.current = fetch(
        withBasePath("/wiki-search.json") + "?v=" + version,
      ).then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json();
      });
    }
    try {
      const index = await request.current;
      setSections(index);
      setStatus("ready");
    } catch {
      request.current = null;
      setStatus("failed");
    }
  }, [version]);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        void open();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [open]);

  const matches = useMemo(() => searchWiki(sections, query), [sections, query]);
  function navigateResults(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (
      event.nativeEvent.isComposing ||
      event.altKey ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey
    )
      return;
    const results = Array.from(resultList.current?.querySelectorAll("a") ?? []);
    if (!results.length) return;
    const fromInput = event.target === input.current;
    const position = results.indexOf(event.target as HTMLAnchorElement);
    if (!fromInput && position < 0) return;
    if (event.key === "Enter" && fromInput) {
      event.preventDefault();
      results[0].click();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      results[Math.min(position + 1, results.length - 1)].focus();
    } else if (event.key === "ArrowUp" && !fromInput) {
      event.preventDefault();
      (results[position - 1] ?? input.current)?.focus();
    }
  }

  return (
    <>
      <button
        type="button"
        className="wiki-search-trigger"
        aria-haspopup="dialog"
        onClick={open}
      >
        <Search size={16} aria-hidden="true" />
        搜索文档
      </button>
      <dialog
        className="wiki-search-dialog"
        ref={dialog}
        aria-label="搜索文档"
        onKeyDown={navigateResults}
        onClose={() => setQuery("")}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="wiki-search-panel">
          <div className="wiki-search-field">
            <Search size={19} />
            <input
              ref={input}
              type="search"
              aria-label="搜索文档"
              placeholder="搜索标题或正文…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="button"
              aria-label="关闭搜索"
              onClick={() => dialog.current?.close()}
            >
              <X size={19} />
            </button>
          </div>
          <div aria-live="polite" className="wiki-search-status">
            {status === "loading" && "正在加载索引…"}
            {status === "failed" && (
              <button onClick={open}>加载失败，重试</button>
            )}
            {status === "ready" &&
              query.trim() &&
              !matches.length &&
              "没有找到相关文档"}
          </div>
          {!!matches.length && (
            <ul className="wiki-results" ref={resultList}>
              {matches.map(({ section, snippet }) => (
                <li key={section.slug}>
                  <Link
                    href={
                      wikiPath(section.slug) +
                      "#" +
                      encodeURIComponent(section.id)
                    }
                    onNavigate={() => dialog.current?.close()}
                  >
                    <strong>{section.title}</strong>
                    {section.heading !== section.title && (
                      <span>{section.heading}</span>
                    )}
                    {snippet && <p>{snippet}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
