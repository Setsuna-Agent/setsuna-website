"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { withBasePath } from "@/lib/paths";
import { searchWiki, type SearchSection } from "@/lib/wiki-search";

export function WikiSearch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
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
      request.current = fetch(withBasePath("/wiki-search.json")).then(
        (response) => {
          if (!response.ok) throw new Error("Search index unavailable");
          return response.json();
        },
      );
    }
    try {
      const index = await request.current;
      setSections(index);
      setStatus("ready");
    } catch {
      request.current = null;
      setStatus("failed");
    }
  }, []);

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
  return (
    <>
      <button
        type="button"
        className="wiki-search-trigger"
        aria-haspopup="dialog"
        onClick={open}
      >
        <Search size={16} />
        搜索文档
      </button>
      <dialog
        className="wiki-search-dialog"
        ref={dialog}
        aria-label="搜索文档"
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
            <ul className="wiki-results">
              {matches.map(({ section, snippet }) => (
                <li key={section.slug}>
                  <a
                    href={
                      withBasePath(`/wiki/${section.slug}/`) +
                      "#" +
                      encodeURIComponent(section.id)
                    }
                    onClick={() => dialog.current?.close()}
                  >
                    <strong>{section.title}</strong>
                    {section.heading !== section.title && (
                      <span>{section.heading}</span>
                    )}
                    {snippet && <p>{snippet}</p>}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
